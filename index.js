
const elBox = document.querySelector(".box")

const request = new XMLHttpRequest()
request.open('GET','https://jsonplaceholder.typicode.com/comments');
request.send();

request.addEventListener('load',function () {
   const data = JSON.parse(request.responseText);

//    console.log(data);

data.forEach(post => {

    const html = `
    <article>
       <h4>ID:${post.id}</h4>
    <p>Email:${post.email}</p>
    
    </article>
    `
 
    elBox.insertAdjacentHTML("beforeend",html)
})
   
})