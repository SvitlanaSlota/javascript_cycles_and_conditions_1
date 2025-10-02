// =======================================================
// Генерація Таблиці Множення (2-9)
// =======================================================

function generateMultiplicationTable() {
    // Отримуємо контейнер, куди будемо додавати таблиці
    const container = document.getElementById('multiplication-table-container');
    
    // Перевіряємо, чи існує контейнер
    if (!container) {
        console.error("Контейнер з ID 'multiplication-table-container' не знайдено!");
        return;
    }

    let htmlContent = '';

    // Зовнішній цикл: для чисел від 2 до 9
    for (let multiplier = 2; multiplier <= 9; multiplier++) {
        // Починаємо новий стовпець (таблицю для одного числа)
        htmlContent += `<div class="table-column">`;
        htmlContent += `<h2>Таблиця множення на ${multiplier}</h2>`;

        // Внутрішній цикл: множимо на числа від 1 до 10
        for (let i = 1; i <= 10; i++) {
            const result = multiplier * i;
            
            // Формуємо рядок: X * Y = Z
            htmlContent += `
                <div class="row">
                    <span>${multiplier} &times; ${i}</span>
                    <span class="result">= ${result}</span>
                </div>
            `;
        }

        // Закінчуємо стовпець
        htmlContent += `</div>`;
    }

    // Вставляємо згенерований HTML-код у контейнер
    container.innerHTML = htmlContent;
}

// Запускаємо функцію для генерації таблиці при завантаженні скрипта
generateMultiplicationTable();