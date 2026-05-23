using LocalAIAssistant.Interfaces;
using LocalAIAssistant.Services;
using Microsoft.SemanticKernel;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

//Ollama service collection
builder.Services.AddSingleton<IOllamaService, OllamaService>();
//builder.Services.AddSingleton<Kernel>(
//    sp =>
//    {
//        var kernelBuilder = Kernel.CreateBuilder();

//        kernelBuilder.Addoll(
//            modelId: "phi3",
//            endpoint: new Uri("http://localhost:11434"));
//        return kernelBuilder.Build();

//    }); 


//
//builder.Services.AddCors(Options => {     Options.AddPolicy("AllowReactApp", policy=>
//    {
//        policy.WithOrigins("http://locahost:5173")
//               .AllowAnyMethod()
//               .AllowAnyHeader();
//    });
//});

builder.Services.AddHttpClient();
builder.Services.AddSingleton<TextChunkService>();
builder.Services.AddSingleton<EmbeddingService>();
builder.Services.AddHttpClient<ChromaService>();
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
        .AllowAnyHeader().AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors("AllowAll");
// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
