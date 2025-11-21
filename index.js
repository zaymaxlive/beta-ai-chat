const PROXY_URL = 'https://black-mud-480e.zaymax-live.workers.dev/'; 
        
        const form = document.getElementById('chat-form');
        const input = document.getElementById('question-input');
        const answerText = document.getElementById('answer-text');
        const sendButton = document.getElementById('send-button');

        async function query(question) {
            try {
                /*const response = await fetch(PROXY_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ question: question }),
                });*/
                const response = await fetch(PROXY_URL, { // Используем новый URL
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ question: question }),
                });

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.error || "Ошибка при получении ответа от сервера.");
                }

                return result.answer; // Сервер возвращает нам только чистый ответ

            } catch (error) {
                console.error("Fetch error:", error);
                return `❌ Ошибка: ${error.message}, ${error}`;
            }
        }

        form.addEventListener('submit', async (e) => {
            e.preventDefault(); 
            const question = input.value.trim();
            if (!question) return;

            sendButton.disabled = true;
            sendButton.textContent = '...';
            answerText.innerHTML = 'Загрузка...';
            
            const answer = await query(question);
            
            // Минимальное форматирование Markdown в HTML
            const formattedAnswer = answer
                .replace(/\n\n/g, '<br><br>') 
                .replace(/\n/g, '<br>')
                .replace(/###\s*(.*?)<br>/g, '<h3>$1</h3>')
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

            answerText.innerHTML = formattedAnswer;

            sendButton.disabled = false;
            sendButton.textContent = 'Отправить';
            input.value = ''; 
        });