using AdminWildWay.Services;
using MudBlazor.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddRazorPages();

builder.Services.AddHttpClient("TrekkingApi", client =>
{
    client.BaseAddress = new Uri("https://localhost:7256/api/"); // --------- API
});

builder.Services.AddScoped<TrekkingApiService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();
app.UseAuthorization();

app.UseEndpoints(endpoints =>
{
    // Map Razor Pages
    endpoints.MapRazorPages();

    endpoints.MapGet("/", context =>
    {
        context.Response.Redirect("/Trails");
        return Task.CompletedTask;
    });
});

app.Run();
