using ChromaDB.Client;

namespace LocalAIAssistant.Services
{
    public class ChromaService
    {

        private readonly HttpClient _client;

        public ChromaService(HttpClient http)
        {
            _client = http;
        }

        public async Task AddDocumentAsync(
            string id,
            string content,
            float[] embedding)
        {
            //var collection =
            //    await _client
            //        .GetOrCreateCollection(
            //            "documents");

            //await collection.Add(
            //    Ids: new List<string>{ id }

            var body = new { ids = new[] {id}, documents = new[] {content}, embeddings = new[] { embedding } };
            await _client.PostAsJsonAsync(
                new Uri("http://localhost:8000/collections/documents/points"),
                body);

               
        }

        public async Task<string>
            SearchAsync(
                float[] embedding)
        {
            var body = new
            {
                embedding = new[] { embedding },
                n_results = 3
            };
            var response = await _client.PostAsJsonAsync(
                new Uri("http://localhost:8000/collections/documents/query"),
                body);
            return await response.Content.ReadAsStringAsync();
        }
    }
}

