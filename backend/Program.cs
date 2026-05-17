using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDbContext>(opt => 
    opt.UseSqlite("Data Source=solicitacoes.db"));

builder.Services.AddCors(options => {
    options.AddDefaultPolicy(policy => {
        policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod();
    });
});

var app = builder.Build();
app.UseCors();

using (var scope = app.Services.CreateScope()) {
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

// GET /solicitacoes
app.MapGet("/solicitacoes", async (AppDbContext db) =>
    await db.Solicitacoes.ToListAsync());

// POST /solicitacoes
app.MapPost("/solicitacoes", async (Solicitacao novaSolicitacao, AppDbContext db) => {
    if (string.IsNullOrWhiteSpace(novaSolicitacao.Titulo) || string.IsNullOrWhiteSpace(novaSolicitacao.Status)) {
        return Results.BadRequest("Os campos 'título' e 'status' são obrigatórios e não podem ser vazios.");
    }

    db.Solicitacoes.Add(novaSolicitacao);
    await db.SaveChangesAsync();
    return Results.Created($"/solicitacoes/{novaSolicitacao.Id}", novaSolicitacao);
});

// PUT /solicitacoes/{id}
app.MapPut("/solicitacoes/{id}", async (int id, Solicitacao atualizacao, AppDbContext db) => {
    var solicitacao = await db.Solicitacoes.FindAsync(id);
    
    if (solicitacao is null) return Results.NotFound();
    
    if (string.IsNullOrWhiteSpace(atualizacao.Status)) {
         return Results.BadRequest("O campo 'status' não pode ser vazio.");
    }

    solicitacao.Status = atualizacao.Status;
    await db.SaveChangesAsync();
    return Results.NoContent();
});

app.Run("http://127.0.0.1:5000");

public class Solicitacao {
    public int Id { get; set; }
    public string Titulo { get; set; } = string.Empty;
    public string Solicitante { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
}

class AppDbContext : DbContext {
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    public DbSet<Solicitacao> Solicitacoes => Set<Solicitacao>();
}