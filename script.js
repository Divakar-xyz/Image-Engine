let searchform=document.getElementById("search-form")
let searchbox=document.getElementById("search-input")
let searchres=document.getElementById("search-result")
let showbtn=document.getElementById("show-more")

let accesskey="Hk-yK4fNciNLR6Y2SJcTm6HBwP2goRwsf-MC6GXai4M"

let keyword=""
let page=1
async function searchimages(params) {
    keyword=searchbox.value
    let url=`https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accesskey}&per_page=12`;
    let response=await fetch(url)
    let data=await response.json()
    let results=data.results
    if(page===1){
        searchres.innerHTML=""
    }
    results.map((results) =>{
        let image=document.createElement("img")
        image.src=results.urls.small
        let imagelink=document.createElement("a")
        imagelink.href=results.links.html
        imagelink.target="_blank"
        imagelink.appendChild(image)
        searchres.appendChild(imagelink)
        showbtn.style.display="block"
    })
}

searchform.addEventListener("submit",(e)=>{
    e.preventDefault()
    page=1
    searchimages()
})

showbtn.addEventListener("click", ()=>{
    page++
    searchimages()
})