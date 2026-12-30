const container = document.getElementById("main_container");

async function init() {
  const id = new URLSearchParams(window.location.search).get("id");
  const response = await fetch("data.json");
  if (!response.ok) throw new Error("Could not load data.json");
  const products = await response.json();
  const p = products.find((item) => item.id === id);

  if (!p) {
    container.innerHTML = '<p>Product not found. <a href="home.html">Back to the menu</a></p>';
    return;
  }

  document.title = `${p.title} | Caffeine`;
  container.innerHTML = `<div class="container1">
        <div class="top">
            <div class="prod_img">
                <img src="${p.image}" alt="${p.title}" srcset="">
                <img src="./assets/background/frame1.png" alt="">
                <img src="./assets/background/pr_bg1.png" alt="" srcset="">
            </div>
        </div>
        <div class="bottom">
            <p>Get your coffee at home within just an hour.</p>
        </div>
    </div>
    <div class="container2">
        <img src="./assets/background/pr_bg2a.png" alt="" srcset="">
        <div class="headings">
            <h1>${p.title}</h1>
            <h2>${p.desc}</h2>
            <p>₹ ${p.price}</p>
        </div>
        <div class="btns">
            <div><a href="order.html?id=${p.id}">Buy Now
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="3.5vh" width="3.5vh" fill="#fff8f0"><path d="M6,22q-0.82,0-1.41-0.59T4,20V8Q4,7.18 4.59,6.59T6,6H8Q8,4.35 9.18,3.17T12,2t2.83,1.17T16,6h2q0.82,0 1.41,0.59Q20,7.18 20,8V20q0,0.82-0.59,1.41T18,22H6Zm0-2H18V8H16v2q0,0.42-0.29,0.71T15,11t-0.71-0.29Q14,10.43 14,10V8H10v2q0,0.42-0.29,0.71T9,11q-0.42,0-0.71-0.29Q8,10.43 8,10V8H6V20ZM10,6h4q0-0.82-0.59-1.41T12,4T10.59,4.59Q10,5.18 10,6ZM6,20V8V20Z"/></svg>
            </a>
            <a>Add to Cart
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="3.5vh" width="3.5vh" fill="#fff8f0"><path d="M11,9V6H8V4h3V1h2V4h3V6H13V9H11ZM5.59,21.41Q5,20.83 5,20t0.59-1.41T7,18q0.83,0 1.41,0.59Q9,19.18 9,20T8.41,21.41Q7.83,22 7,22T5.59,21.41Zm10,0Q15,20.83 15,20t0.59-1.41T17,18t1.41,0.59Q19,19.18 19,20t-0.59,1.41T17,22t-1.41-0.59ZM1,4V2H4.28l4.25,9h7l3.9-7H21.7l-4.4,7.95q-0.27,0.5-0.74,0.78T15.55,13H8.1L7,15H19v2H7q-1.13,0-1.71-0.98T5.25,14.05L6.6,11.6L3,4H1Z"/></svg>
            </a>
        </div>
            <div><a>Check out at our nearest Cafe</a></div>
        </div>
        <div class="desc">
            <div>
                <img src="./assets/background/pr_bg2b.png" alt="" srcset="">
            </div>
            <h2>Description</h2>
            <p>${p.about || p.about}</p>
        </div>
    </div>
    <div class="container3">
        <div class="top">
            <img src="./assets/background/pr_bg3a.png" alt="" srcset="">
        </div>
        <div class="bottom">
            <img src="./assets/background/pr_bg3b.png" alt="" srcset="">
        </div>
    </div>`;
}

init().catch(console.error);