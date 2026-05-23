using LocalAIAssistant.Interfaces;
using LocalAIAssistant.Models;
using LocalAIAssistant.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.SemanticKernel.ChatCompletion;
using OllamaSharp;
namespace LocalAIAssistant.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    /* public class ChatController: ControllerBase
     {

         private static List<ChatMessage> _chatHistory = new();

         [HttpPost]
         public async Task<IActionResult> Ask([FromBody] ChatRequest request)
         {
             try
             {
                 var uri = new Uri("http://localhost:11434");
                 var ollama = new OllamaApiClient(uri, "phi3");
                 ollama.SelectedModel = "phi3";


                 var response = await ollama.GenerateAsync(request.Prompt).ToListAsync();
                 string result = string.Join("", response.Select(r => r.Response));
                 _chatHistory.Add(new ChatMessage
                 {
                     UserMessage = request.Prompt,
                     AIResponse = result,
                     CreatedAt = DateTime.Now
                 });

                 return Ok(result);
             }
             catch (Exception ex)
             {
                 return BadRequest(ex.Message);
             }
         }



         [HttpPost("review")]
         public async Task<IActionResult> ReviewCode([FromBody] ChatRequest request)
         {
             try
             {
                 var uri = new Uri("http://localhost:11434");
                 var ollama = new OllamaApiClient(uri, "phi3");
                 ollama.SelectedModel = "phi3";

                 var fullPrompt = $@"You are a senior .NET architect and C# code reviewer
                                 , Review the following code.
                                     Identify:
                                   1. Bugs
                                   2. Performance Issues. 3. Security Problems. 4. Clean code improvements Code: {request.Prompt}";
                 var response = await ollama.GenerateAsync(fullPrompt).ToListAsync();
                 string result = string.Join("", response.Select(r => r.Response));
                 _chatHistory.Add(new ChatMessage
                 {
                     UserMessage = request.Prompt,
                     AIResponse = result,
                     CreatedAt = DateTime.Now
                 });

                 return Ok(result);
             }
             catch (Exception ex)
             {
                 return BadRequest(ex.Message);
             }
         }


         [HttpPost("generate-tests")]
         public async Task<IActionResult> GenerateTest([FromBody] ChatRequest request)
         {
             try
             {
                 var uri = new Uri("http://localhost:11434");
                 var ollama = new OllamaApiClient(uri, "phi3");
                 ollama.SelectedModel = "phi3";

                 var fullPrompt = $@"You are a senior .NET test engineer. generate xUnit test cases for this C# code.
                                  {request.Prompt}";
                 var response = await ollama.GenerateAsync(fullPrompt).ToListAsync();
                 string result = string.Join("", response.Select(r => r.Response));
                 _chatHistory.Add(new ChatMessage
                 {
                     UserMessage = request.Prompt,
                     AIResponse = result,
                     CreatedAt = DateTime.Now
                 });

                 return Ok(result);
             }
             catch (Exception ex)
             {
                 return BadRequest(ex.Message);
             }
         }


         [HttpPost("generate-crud")]
         public async Task<IActionResult> GenerateCrud([FromBody] ChatRequest entityName)
         {
             try
             {
                 var uri = new Uri("http://localhost:11434");
                 var ollama = new OllamaApiClient(uri, "phi3");
                 ollama.SelectedModel = "phi3";

                 var fullPrompt = $@"You are a senior .NET core architect. generate complete CRUD API code for this entity in C#. Entity Name:
                                  {entityName.Prompt} Include: 1.Model, 2. Controller, 3. Service, 4. Repository, 5. DbContext";
                 var response = await ollama.GenerateAsync(fullPrompt).ToListAsync();
                 string result = string.Join("", response.Select(r => r.Response));
                 _chatHistory.Add(new ChatMessage
                 {
                     UserMessage = entityName.Prompt,
                     AIResponse = result,
                     CreatedAt = DateTime.Now
                 });

                 return Ok(result);
             }
             catch (Exception ex)
             {
                 return BadRequest(ex.Message);
             }
         }

         [HttpPost("optimize-sql")]
         public async Task<IActionResult> OptimizeSql([FromBody] ChatRequest sql)
         {
             try
             {
                 var uri = new Uri("http://localhost:11434");
                 var ollama = new OllamaApiClient(uri, "phi3");
                 ollama.SelectedModel = "phi3";

                 var fullPrompt = $@"You are a senior SQL architect.
                 Optimize this SQL query. suggest: better performance, index improvements, query tuning, best practices.
                 SQL query:
                                  {sql.Prompt}";
                 var response = await ollama.GenerateAsync(fullPrompt).ToListAsync();
                 string result = string.Join("", response.Select(r => r.Response));
                 _chatHistory.Add(new ChatMessage
                 {
                     UserMessage = sql.Prompt,
                     AIResponse = result,
                     CreatedAt = DateTime.Now
                 });

                 return Ok(result);
             }
             catch (Exception ex)
             {
                 return BadRequest(ex.Message);
             }
         }

         [HttpGet("history")]
         public IActionResult GetHistory()
         {
             return Ok(_chatHistory);  
         }


     }

 }*/
    public class ChatController : ControllerBase
    {
        private readonly IOllamaService _ollamaService;

        private readonly EmbeddingService _embeddingService;

        private readonly TextChunkService   _chatHistoryService;
        private readonly ChromaService _chrom;
        public ChatController(IOllamaService ollamaService, EmbeddingService embeddingService, TextChunkService textChunkService, ChromaService chroma)
        {
            _ollamaService = ollamaService;
            _embeddingService = embeddingService;
            _chatHistoryService = textChunkService;
            _chrom = chroma;

        }

         [HttpPost("review")]
         public async Task<IActionResult> ReviewCode([FromBody] ReviewRequest request)
           {
               try
               {
                   //var prompt = $@"You are a senior .NET architect and C# code reviewer
                   //                , Review the following code.
                   //                    Identify:
                   //                  1. Bugs
                   //                  2. Performance Issues. 3. Security Problems. 4. Clean code improvements Code: {code}";
                   var result = await _ollamaService.ReviewCodeAsync(request.Code);
                   return Ok(new ChatMessage
                   {
                       AIResponse = result,
                       CreatedAt = DateTime.Now
                   });
               }
               catch (Exception ex)
               {
                   return BadRequest(ex.Message);
               }
           }


        [HttpPost("chat")]
        public async Task<IActionResult> AskQuestion([FromBody] ChatRequest request)
        {
            try
            {
                var response = await _ollamaService.GenerateResponseAsync(request.Prompt);
                return Ok(new ChatMessage
                {
                    AIResponse = response,
                    CreatedAt = DateTime.Now
                });
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("FileContent")]
        public async Task<IActionResult> AskQuestionFromFile([FromBody] ChatRequest request)
        {
            try
            {
                string safePrompt =
    request.Prompt ?? "";

              //  string safeHistory =
                    //request.History ?? "";

                string safeFileContent =
                    request.FileContent ?? "";

                safePrompt =
                    safePrompt
                        .Replace("\r", " ")
                        .Replace("\n", " ")
                        .Trim();


                safeFileContent =
                    safeFileContent
                        .Replace("\r", " ")
                        .Replace("\n", " ")
                        .Replace("\t", " ")
                        .Trim();

                safeFileContent =
                    safeFileContent.Substring(
                        0,
                        Math.Min(
                            safeFileContent.Length,
                            300));

                var finalPrompt = $@"

Analyze this content carefully.

Content:
{safeFileContent}

Question:
{safePrompt}

Answer based on uploaded file..
";
                //string prompt = request.Prompt ?? "";
                //string safeHistory = request.History ?? "";
              //  string safeFileContent = request.FileContent ?? "";

                //if (!string.IsNullOrWhiteSpace(request.History))
                //{ safeHistory = request.History.Substring(0, Math.Min(request.History.Length, 3000)); }



                //if (!string.IsNullOrWhiteSpace(request.FileContent))
                //{
                //    safeFileContent = request.FileContent.Substring(0, Math.Min(request.FileContent.Length, 1000));
                //}

                ////
                //var finalPrompt = $@"Conversion History: {safeHistory}  Uploaded File content: {safeFileContent} Current user question : {request.Prompt} Answer based on uploaded file.";
               

                Console.WriteLine(finalPrompt);
                var response = await _ollamaService.GenerateResponseAsync(finalPrompt);


                // STEP 1: Split the file content into chunks
                var chucks = _chatHistoryService.ChunkText(request.FileContent);
                Console.WriteLine($"Total Chunks: {chucks.Count}");

                // Step 2: Generate embeddings for each chunk and store in ChromaDB
                foreach ( var chuck in chucks )
                {
                    Console.WriteLine( $"chuck: {chuck}");
                    var embedding = await _embeddingService.GetEmbeddingAsync(chuck);
                  //  await _chrom.AddDocumentAsync(Guid.NewGuid().ToString(), chuck, embedding);
                    Console.WriteLine($" embedding: { embedding.Length}" );
                }

                // Step3: Generate embedding for the user question and retrieve relevant chunks from ChromaDB
                var questionEmbedding = await _embeddingService.GetEmbeddingAsync(request.Prompt);

                // Step 4: search in chromaDB and get relevant chunks

                var context = await _chrom.SearchAsync(questionEmbedding);

                // Steo5: Construct the final prompt with retrieved context and conversation history
                var finalPrompt1 = $@" Question: {request.Prompt} Answer based on uploaded file content. Uploaded File content: {context}";
                Console.WriteLine(finalPrompt1);

                // Step 6: Send the final prompt to Ollama and get the response
              //  var response = await _ollamaService.GenerateResponseAsync(finalPrompt1);

                // step 7 : return response to user
                return Ok(new ChatMessage
                 {
                    AIResponse = response,
                    CreatedAt = DateTime.Now
                });
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("stream")]
        public async Task Stream([FromBody] ChatRequest request)
        {
            Response.ContentType = "text/plain";

            await foreach (var chuck in _ollamaService.StreamResponseAsync(request.Prompt))
            {
                await Response.WriteAsync(chuck);

                await Response.Body.FlushAsync();
            }
        }


        [HttpPost("interview")]
        public async Task<IActionResult> Interview([FromBody] InterviewRequest request)
        {
            try
            {
                var finalPrompt = $@"You are a senior technial interviewer. Conduct a technical interview based on this question: {request.Question} Ask one interview question.
Difficulty: {request.Difficulty} Focus on - real scenarious, coding, architecture and best practices. Ask one question only.";

                var response = await _ollamaService.GenerateResponseAsync(finalPrompt);
                return Ok(new ChatMessage
                {
                    AIResponse = response,
                    CreatedAt = DateTime.Now
                });
            }
            catch (Exception ex)
            { return BadRequest(ex.Message); }
        }


        [HttpPost("evaluate")]
        public async Task<IActionResult> InterviewRequest([FromBody] InterviewRequest request)
        {
            try
            {
                var finalPrompt = @"You are a senior technial interviewer. Question:
{request.Question} and candidate answer: {request.Answer} 
Evaluate the answer. Provide feedback on: 1. Correctness 2. Code quality 3. Performance 4. Best practices 5. Score out of 10 6. Improvement. Be specific and provide examples for improvement if needed.";
                var response = await _ollamaService.GenerateResponseAsync(finalPrompt);
                return Ok(new ChatMessage
                {
                    AIResponse = response,
                    CreatedAt = DateTime.Now
                });
            }
            catch (Exception ex)
            { return BadRequest(ex.Message); }
        }

    }
}
