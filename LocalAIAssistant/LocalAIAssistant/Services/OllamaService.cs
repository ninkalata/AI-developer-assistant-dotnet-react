using Azure.Core;
using LocalAIAssistant.Interfaces;
using OllamaSharp;
using System.Text.Json;

namespace LocalAIAssistant.Services
{
    public class OllamaService: IOllamaService
    {

        private readonly OllamaApiClient _ollama;
          
        public OllamaService(IConfiguration configuration)
        {
            // var baseUrl = configuration["OllamaSettings:BaseUrl"];
            // var modelName = configuration["OllamaSettings:ModelName"];
           
         
             var uri = new Uri("http://localhost:11434");
           // var uri = new Uri(baseUrl);
            _ollama = new OllamaApiClient(uri, "llama3");
            _ollama.SelectedModel = "llama3";
        }

        public async Task<string> GenerateResponseAsync(string prompt)
        {
            try  
            {
                string result = "";
               // using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(30));
                //var response = _ollama.GenerateAsync(prompt, cancellationToken: cts.Token);
                // string result = string.Join("", response.Select(r => r.Response));
                var response= _ollama.GenerateAsync(prompt);
                await foreach (var stream in response)
                {
                    {
                        if (stream?.Response != null && stream != null)
                        {
                            result += stream.Response;
                        }
                    }
                }
                return result;
                //return string.IsNullOrWhiteSpace(result) ? "No AI response generated" : result ;
            }
            //catch (TaskCanceledException)
            //{
            //    return "AI request timeout";
            //}
            catch (Exception ex)
            {
                return $"OLLAMA Error: {ex.Message}";
            }
        }

        public async Task<string> ReviewCodeAsync(string prompt)
        {
            var promptTemplate = await System.IO.File.ReadAllTextAsync("Prompts/CodeReviewPrompt.txt");
            var fullPrompt = promptTemplate.Replace("{{code}}", prompt);

            return await GenerateResponseAsync(fullPrompt);

        }

        public async IAsyncEnumerable<string> StreamResponseAsync(string prompt)
        {
            var requestBody = new
            {
                model = "llama3",
                prompt = prompt,
                stream = true
            };

            using var httpClient = new HttpClient { Timeout =TimeSpan.FromMinutes(5)};
            var response = await httpClient.PostAsJsonAsync(
                "http://localhost:11434/api/generate", requestBody);

            var stream = await response.Content.ReadAsStreamAsync();
            using var reader = new StreamReader(stream);

            while(!reader.EndOfStream)
            {
                var line = await reader.ReadLineAsync();

                if(!string.IsNullOrWhiteSpace(line))
                {
                    
                        using var json = JsonDocument.Parse(line);

                        var text = json.RootElement.GetProperty("response").GetString();

                        if(!string.IsNullOrEmpty(text))
                        {
                            yield return text;
                        }
                   
                }
            }
        }


    }
}