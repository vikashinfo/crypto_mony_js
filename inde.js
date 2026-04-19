const idDi = document.getElementById("crince");

async function cripto() {
  try {
    const resposes = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd",
    );
    const data = await resposes.json();
    console.log(data);

    data.forEach((item) => {
      console.log(item);

      const cards = document.createElement("div");
      cards.className = "card";
      cards.innerHTML += `

       <img src="${item.image}" alt="coin">
      <p class="name"> Name: ${item.name}</p>
      <p class="ath"> ath: ${item.ath}</p>
      <p class="symbol">Symbol:  ${item.symbol}</p>

      
      
      
      
      
      
      `;
      cards.onclick = () => {
        window.location.href = `crypto.html?id=${item.id}`;
      };

      idDi.appendChild(cards);
    });
  } catch (error) {
    console.log(error);
  }
}
cripto();
