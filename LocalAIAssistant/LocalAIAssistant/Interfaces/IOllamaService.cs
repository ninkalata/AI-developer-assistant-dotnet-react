namespace LocalAIAssistant.Interfaces
{
    public interface IOllamaService
    {
        Task<string> GenerateResponseAsync(string prompt);
        Task<string> ReviewCodeAsync(string prompt);

        IAsyncEnumerable<string> StreamResponseAsync(string prompt);

    }
}
