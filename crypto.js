const prams = new URLSearchParams(window.location.search);
const idata = prams.get("id");
console.log("ID:", idata);

async function nextCropto() {
  try {
    const resps = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd",
    );
    const dataid = await resps.json();
    console.log(dataid);
    const findmaydata = dataid.find((item) => item.id === idata);
    console.log(findmaydata);

    document.getElementById("nextdata").innerHTML = `

   <div class="image_card"> <img src="${findmaydata.image}"  alt="phots"></div>
    <p>Name: ${findmaydata.name}</p>

    <P class="symbol">  
symbol
: ${findmaydata.symbol}</p>
<p> 
    <p> <strong>Ath: </strong> ${findmaydata.ath}</p>
    <p>Ath_change_precentage: ${findmaydata.ath_change_percentage}</p>
    <p> Ath_date:  ${findmaydata.ath_date}</p>
    <p>
circulating_supply:  ${findmaydata.circulating_supply}</p>
<h3 class="price"> 
current_price
: ${findmaydata.current_price}</h3>
<h4>
low_24h
: ${findmaydata.low_24h}</h4>
<p> fully_diluted_valuation
: ${findmaydata.fully_diluted_valuation}</p>
<p> 
high_24h
: ${findmaydata.high_24h}</p>
<p> last_updated
: ${findmaydata.last_updated}</p>
<p>
market_cap
: ${findmaydata.market_cap}</p>
<p> 
market_cap_change_24h
:${findmaydata.market_cap_change_24h}</p>
<p>
market_cap_change_percentage_24h
:  ${findmaydata.market_cap_change_percentage_24h}</p>
<p> 
market_cap_rank: ${findmaydata.market_cap_rank}</p>
<p>
max_supply
:${findmaydata.max_supply}</p>
<p>
price_change_24h: 
${findmaydata.price_change_24h}</p>

total_supply
: ${findmaydata.total_supply}</p>
<p>${findmaydata.total_volume}</p>



    
    `;
  } catch (error) {
    console.log(error);
  }
}
nextCropto();
