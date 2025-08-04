window.onload=()=>{
    const searchBox=document.getElementById('search');
    
    searchBox.addEventListener('focusout',()=>{
        formSubmit();
    })
}
const seachBtn=document.getElementById('searchbtn');
seachBtn.addEventListener('click',()=>{
    formSubmit();
})
const formSubmit=()=>{
    const searchBox=document.getElementById('search');
    if(searchBox.value!=""){
        getUser(searchBox.value);
        searchBox.value="";
    }
    return false;
}

const getUser=async(username)=>{
    const API_URL="https://api.github.com/users";
    const main=document.getElementById('main');

    const response=await fetch(`${API_URL}/${username}`);
    const data=await response.json();

    const card=`
    <div class="card">
        <div>
            <img class="avatar" src=${data.avatar_url} alt="dp">
        </div>
        <div class="user-detail">
        <h2>${data.name}</h2>
        <h3>${data.bio}</h3>
        <ul class="more-details">
            <li>${data.following}<strong>following</strong></li>
            <li>${data.followers}<strong>followers</strong></li>
            <li>${data.public_repos}<strong>Repos</strong></li>
        </ul>
        <div id="repos"> </div>
        </div>
    </div>


    `
    main.innerHTML=card
    getRepo(API_URL,username);
}
const getRepo = async (API_URL,username)=>{
    const repos=document.getElementById('repos');
    const response=await fetch(`${API_URL}/${username}/repos`);
    const data=await response.json();

    data.forEach(repo => {
        const element=document.createElement('a');
        element.classList.add('repo');
        element.href=repo.html_url;
        element.innerHTML=repo.name
        element.target="_blank";
        repos.appendChild(element);
    });
}