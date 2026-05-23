namespace LocalAIAssistant.Services
{
    public class TextChunkService
    {
        // This method splits the input text into chunks of a specified size with a certain overlap.
        public List<string> ChunkText(string text)
        {
           const int chunkSize = 500; // Default chunk size
            var chunks = new List<string>();
for (int i = 0; i < text.Length; i += chunkSize)
            {
                int size = Math.Min(chunkSize, text.Length - i);
                chunks.Add(text.Substring(i, size));
            }
            return chunks;
        }
    }
}
