const api = "http://www.omdbapi.com/?apikey=83fbac13"
const form = document.getElementById("form")
const searchBtn = document.getElementById("search-btn")
const search = document.getElementById("search")
const main = document.getElementById("main")
let searchList = []
let watchList = []
let isWatchList = false

form.addEventListener("submit", function(e){
    e.preventDefault()
    fetch(`${api}&s=${search.value}`)// api + "s"
    .then(res=>res.json())
    .then(data=> {
        if(data.Response === "True"){
        searchList = data
            renderSearch()
        }
        else{
            renderError()
        }
    })
})

async function renderSearch(){
   let html = '<div class="movies">'
   
   
   for(let result of searchList.Search){
    const res = await fetch(`${api}&i=${result.imdbID}`)
    const data = await res.json()

   html += 
   `<div class="movie">
        <img class="poster" src="${data.Poster}" > 
        <div class="movieDescription">
            <h2 class="title">${data.Title} <span><i class="fa-solid fa-star" style="color: #FEC654;"> </i>${data.imdbRating}</span></h2> 
            <div class="details">
                <div>${data.Runtime}</div><div>${data.Genre}</div><button data-id="${data.imdbID}" class="watchlist-btn"><img src="./images/plus.png"> Watchlist</button>
            </div>
            <div class="plot">${data.Plot}</div>
        </div>
    </div>`
   }
   html += '</div>'
   main.innerHTML = html
}

   document.addEventListener('click', function(e){
    
        if(e.target.dataset.id)
        {
            if(isWatchList){
                watchList = watchList.filter(item=> item.imdbID !== e.target.dataset.id)
                renderWatchList()
                console.log(watchList)
            }
            else{
                let movie = searchList.Search.find(item=> item.imdbID === e.target.dataset.id)
                watchList.push(movie)
                console.log(watchList)
            }
        }

        if(e.target.id==="myWatchList")
        {
            console.log("clicked")
            if(!isWatchList){
                document.getElementById("title").textContent = "My Watchlist"
                document.getElementById("myWatchList").textContent = "Search for movies"
                document.getElementById("filmSearch").classList.add("hidden")
                renderWatchList()

                isWatchList = true
            }
            else{
                document.getElementById("title").textContent = "Find your film"
                document.getElementById("myWatchList").textContent = "My Watchlist"
                document.getElementById("filmSearch").classList.remove("hidden")
                renderStart()
                isWatchList = false
            }
            
        }
   })

   async function renderWatchList(){
   let html = '<div class="movies">'
   
   
   for(let result of watchList){
    const res = await fetch(`${api}&i=${result.imdbID}`)
    const data = await res.json()

            // console.log(data.Poster)
   html += 
   ` <div class="movie">
            <img class="poster" src="${data.Poster}" > 
            <div class="movieDescription">
                <h2 class="title">${data.Title} <span><i class="fa-solid fa-star" style="color: #FEC654;"> </i>${data.imdbRating}</span></h2> 
                <div class="details">
                    <div>${data.Runtime}</div><div>${data.Genre}</div><button data-id="${data.imdbID}" class="watchlist-btn"><img src="./images/remove.png"> Watchlist</button>
                </div>
                <div class="plot">${data.Plot}</div>
            </div>
        </div>
    `
    // console.log(html)

   }
   html += `</div>`
   main.innerHTML = html
   
}

function renderError()
{
   const html =  `<div class="results">
        <span class="errorText">Unable to find what you are looking for. Please try another search. </span>
    </div>`
    main.innerHTML = html
}

function renderStart()
{
   const html = `<div class="results">
    <img class="movieIcon" src="./images/Icon.png"><p>Start Exploring</p>
    </div>`
    main.innerHTML = html
}