namespace LocalAIAssistant.Services
{
    public class EmbeddingService
    {
        private readonly HttpClient _httpClient;

        public EmbeddingService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }


        // This method sends a request to the embedding API and retrieves the embedding vector for the given text.
        public async Task<float[]> GetEmbeddingAsync(string text)
        {
            var requestBody = new
            {
                model = "nomic-embed-text",
                prompt = text
            };

            var response = await _httpClient.PostAsJsonAsync("http://localhost:11434/api/embed", requestBody);

            var result = await response.Content.ReadFromJsonAsync<Models.EmbeddingResponse>();

            return result?.embedding ?? Array.Empty<float>();


        }
    }
}
