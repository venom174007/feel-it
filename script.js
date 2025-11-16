const generateBtn = document.getElementById('generateBtn');
const outputDiv = document.getElementById('output');
const recommendationCards = document.getElementById('recommendationCards');

// Recommendations Data (can add more)
const recommendations = [
  {title:"One Piece", desc:"Epic adventure manga", img:"https://source.unsplash.com/200x200/?pirate,manga"},
  {title:"Harry Potter", desc:"Wizarding world adventures", img:"https://source.unsplash.com/200x200/?wizard,magic"},
  {title:"Attack on Titan", desc:"Action-packed fan favorite", img:"https://source.unsplash.com/200x200/?anime,titan"},
  {title:"Your Name", desc:"Romantic and emotional", img:"https://source.unsplash.com/200x200/?romance,anime"},
  {title:"Naruto", desc:"Shinobi world adventure", img:"https://source.unsplash.com/200x200/?ninja,anime"}
];

// Render recommendations
recommendations.forEach(r=>{
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = <img src="${r.img}" alt="${r.title}"><h3>${r.title}</h3><p>${r.desc}</p>;
  recommendationCards.appendChild(card);
});

// Generate story function
generateBtn.addEventListener('click', async ()=>{
  const apiKey = document.getElementById('apiKey').value.trim();
  const bookName = document.getElementById('bookName').value.trim();

  if(!apiKey) return alert("Enter your OpenAI API key");
  if(!bookName) return alert("Enter a book/manga/manhwa name");

  outputDiv.innerHTML = '<p>Generating story...</p>';

  try{
    const response = await fetch('https://api.openai.com/v1/chat/completions',{
      method:'POST',
      headers:{
        'Content-Type':'application/json',
        'Authorization':Bearer ${apiKey}
      },
      body: JSON.stringify({
        model:"gpt-4",
        messages:[
          {role:"system", content:"You are a creative storyteller. Write the story faithfully with all characters, emotions, pacing, and important events."},
          {role:"user", content:Generate a detailed story for the book/manga/manhwa named "${bookName}" including characters, emotions, and atmosphere.}
        ],
        temperature:0.8,
        max_tokens:2000
      })
    });

    const data = await response.json();
    const storyText = data.choices[0].message.content;

    // Optional free image
    const imageURL = https://source.unsplash.com/600x400/?${encodeURIComponent(bookName)},fantasy;

    outputDiv.innerHTML = `<div class="story-block">
      <h2>${bookName}</h2>
      <p>${storyText}</p>
      <img src="${imageURL}" alt="Illustration">
    </div>`;

  } catch(err){
    console.error(err);
    outputDiv.innerHTML = '<p>Error generating story. Check your API key or network.</p>';
  }
});