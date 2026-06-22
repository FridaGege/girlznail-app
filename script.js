const jokes = [
  'Proč kůň stále nosí koberec? Protože mu říká „žlutá?“... corn-y!',
  'Co řekl meteorolog? Dnes je přímo slaměný den.',
  'Proč se brambora bála veřejného projevu? Protože měla strach z vysmátí.',
  'Jak se říká počítačovému koni? Hardwarový kůň.',
  'Co řekl algebraický učitel? Dnes mám přímo roztřený den.',
  'Proč je kukuřice dobrý komik? Protože je její humor vždy opepřený.',
  'Jak nazveš kočku, která zpívá? Meowsician.',
  'Když vědec narazil do kosti, řekl: „No to je ale prasklina!"',
  'Proč se kniha zamilovala? Protože našla spisovatelský tón.',
  'Kůň v baru si objednal kukuřici, protože se chtěl cítit corny a spokojeně si cmukal.',
];

function getRandomJoke() {
  return jokes[Math.floor(Math.random() * jokes.length)];
}

document.addEventListener('DOMContentLoaded', () => {
  const jokeButton = document.getElementById('jokeButton');
  const jokeBox = document.getElementById('jokeBox');
  const horse = document.querySelector('.horse');
  const cornCob = document.getElementById('cornCob');

  if (!jokeButton || !jokeBox || !horse || !cornCob) return;

  jokeButton.addEventListener('click', () => {
    const joke = getRandomJoke();
    jokeBox.textContent = `Kůň říká: ${joke}`;
    horse.classList.add('feeding');
    cornCob.classList.add('animate');

    window.setTimeout(() => {
      horse.classList.remove('feeding');
      cornCob.classList.remove('animate');
    }, 1000);
  });
});
