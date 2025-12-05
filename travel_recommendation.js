const searchBtn = document.getElementById('btnSearch');
const resetBtn = document.getElementById('btnClear');
const searchInput = document.getElementById('searchInput');
const resultDiv = document.getElementById('resultContainer');

function searchCondition() {
    const input = document.getElementById('searchInput').value.toLowerCase().trim();
    resultDiv.innerHTML = '';

    fetch('travel_recommendation_api.json')
        .then(response => response.json())
        .then(data => {
            if (input.includes('beach')) {
                data.beaches.forEach(item => {
                    displayResult(item.name, item.imageUrl, item.description, item.timeZone);
                });
            } else if (input.includes('temple')) {
                data.temples.forEach(item => {
                    displayResult(item.name, item.imageUrl, item.description, item.timeZone);
                });
            } else if (input.includes('country')) {
                data.countries.forEach(country => {
                    country.cities.forEach(city => {
                        displayResult(city.name, city.imageUrl, city.description, city.timeZone);
                    });
                });
            } else {
                const country = data.countries.find(item => item.name.toLowerCase() === input);
                if (country) {
                    country.cities.forEach(city => {
                        displayResult(city.name, city.imageUrl, city.description, city.timeZone);
                    });
                } else {
                    resultDiv.innerHTML = `
                        <div style="background: rgba(255, 255, 255, 0.2); padding: 20px; border-radius: 10px; text-align: center; color: white; border: 1px solid rgba(255,255,255,0.3);">
                            <h3 style="color: #ff6b6b; margin-bottom: 10px;">⚠️ Destination not found</h3>
                            <p style="font-size: 1rem;">We couldn't find what you're looking for.</p>
                            <p style="margin-top: 10px;">Try searching for keywords like:</p>
                            <div style="display: flex; gap: 10px; justify-content: center; margin-top: 10px;">
                                <span style="background: #008080; padding: 5px 10px; border-radius: 5px; font-size: 0.9rem;">Beach</span>
                                <span style="background: #008080; padding: 5px 10px; border-radius: 5px; font-size: 0.9rem;">Temple</span>
                                <span style="background: #008080; padding: 5px 10px; border-radius: 5px; font-size: 0.9rem;">Japan</span>
                            </div>
                        </div>
                    `;
                }
            }
        })
        .catch(error => {
            console.error('Error:', error);
            resultDiv.innerHTML = '<p style="color: red; text-align: center;">Failed to fetch data.</p>';
        });
}

function displayResult(name, image, description, timeZone) {
    const card = document.createElement('div');
    card.classList.add('result-card');

    let timeDisplay = '';
    try {
        if (timeZone) {
            const options = {
                timeZone: timeZone,
                hour12: true,
                hour: 'numeric',
                minute: 'numeric',
                second: 'numeric'
            };
            const localTime = new Date().toLocaleTimeString('en-US', options);
            timeDisplay = `<p style="font-weight: bold; color: #d35400;">⏰ Current Time: ${localTime}</p>`;
        }
    } catch (error) {
        console.error("Time zone error", error);
    }

    card.innerHTML = `
        <img src="${image}" alt="${name}">
        <div class="card-content">
            <h3>${name}</h3>
            ${timeDisplay}
            <p>${description}</p>
            <button class="btn-visit">Visit</button>
        </div>
    `;

    resultDiv.appendChild(card);
}

function resetResult() {
    searchInput.value = '';
    resultDiv.innerHTML = '';
}

searchInput.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    searchBtn.click();
  }
});

searchBtn.addEventListener('click', searchCondition);
resetBtn.addEventListener('click', resetResult);