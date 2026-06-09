
  // Step 1: Create an array with image and player info
  const players = [
    {
      img: "/11.jpeg",
      name: "Lionel Messi",
      info: "Lionel Messi is an Argentine professional footballer widely regarded as one of the greatest players of all time. He has won multiple Ballon d'Or awards."
    },
    {
      img: "/10.jpeg",
      name: "Cristiano Ronaldo",
      info: "Cristiano Ronaldo is a Portuguese professional footballer known for his incredible athleticism and goal-scoring prowess. He has played for top clubs like Manchester United, Real Madrid, and Juventus."
    },
    {
      img: "/7.jpeg",
      name: "Roger Federer",
      info: "Roger Federer is a Swiss professional tennis player, considered one of the greatest in tennis history with 20 Grand Slam singles titles."
    },
    {
      img: "/9.jpeg",
      name: "Carl Lewis",
      info: "Carl Lewis is an American former track and field athlete, a nine-time Olympic gold medalist known for sprinting and long jump."
    },
    {
      img: "/8.jpeg",
      name: "Michael Phelps",
      info: "Michael Phelps is an American former competitive swimmer and the most decorated Olympian of all time with 23 gold medals."
    },
    {
      img: "/17.jpg",
      name: "Kohei Uchimura",
      info: "Kohei Uchimura is a Japanese artistic gymnast, often called the 'King of Gymnastics', with multiple Olympic golds and world championships."
    },
    {
      img: "/15.jpeg",
      name: "Usain Bolt",
      info: "Usain Bolt is a Jamaican sprinter known as the fastest man alive, holding world records in the 100m and 200m sprints."
    },
    {
      img: "/6.jpeg",
      name: "Muhammad Ali",
      info: "Muhammad Ali was an American professional boxer, activist, and philanthropist, widely regarded as one of the greatest boxers of all time."
    },
    {
      img: "/5.jpeg",
      name: "Arnold Schwarzenegger",
      info: "Arnold Schwarzenegger is an Austrian-American actor, former professional bodybuilder, and politician who served as Governor of California."
    }
  ];

  let currentIndex = 0;

  // Step 2: Open modal with info
  function openModal(index) {
    currentIndex = index;
    document.getElementById("modal").style.display = "block";
    updateModal();
  }

  // Step 3: Close modal
  function closeModal() {
    document.getElementById("modal").style.display = "none";
  }

  // Step 4: Update modal content
  function updateModal() {
    const player = players[currentIndex];
    document.getElementById("modal-img").src = player.img;
    document.getElementById("modal-text").innerHTML = `<h2>${player.name}</h2><p>${player.info}</p>`;
  }

  // Step 5: Navigation buttons
  function prevImage() {
    currentIndex = (currentIndex - 1 + players.length) % players.length;
    updateModal();
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % players.length;
    updateModal();
  }
