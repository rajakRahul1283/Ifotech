document.addEventListener("DOMContentLoaded", () => {
  
  // ==========================================
  // 1. 100+ PORTFOLIO IMAGES GENERATOR
  // ==========================================
  
  // Image Data Config
  const laptopBrands = ["HP", "Dell", "Asus", "Lenovo", "Acer", "MSI"];
  const printerBrands = ["HP", "Canon", "Epson", "Brother"];
  
  // 1. Laptop & Component Images
  const laptopImgs = [
    "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1588872657578-7bfdd04cb312?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1504707748692-419802cf939d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1531297172864-45d1b559b122?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=600&q=80"
  ];
  
  // 2. Printer Images
  const printerImgs = [
    "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1598124041177-3e1174c87fb8?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1624376377777-62f4b005e834?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1588698188151-51259e8631d8?auto=format&fit=crop&w=600&q=80"
  ];

  // 3. LAN & Networking Images
  const lanImgs = [
    "https://images.unsplash.com/photo-1544197150-b99a580b7e28?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1562813733-b31f71025d54?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1551721434-8b94ddff0e6d?auto=format&fit=crop&w=600&q=80"
  ];

  // 4. Shop / Repair Technicians Images
  const shopImgs = [
    "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1562408590-e32931084e23?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1580927752452-89d86da3fa0a?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1555664041-61536d4bc88a?auto=format&fit=crop&w=600&q=80"
  ];

  const laptopRepairs = [
    { title: "Dead Motherboard IC Repair", desc: "Replaced shorted IC. Laptop is powering on perfectly." },
    { title: "Original Display Replaced", desc: "Fixed broken screen with OEM 1080p IPS panel display." },
    { title: "Heating & Thermal Fix", desc: "Chemical cleaning and applied new thermal paste for cooling." },
    { title: "Broken Hinge Fabricated", desc: "Rebuilt shattered body hinges. Opening smoothly now." },
    { title: "SSD Fast Upgrade", desc: "Replaced slow Hard Drive with NVMe SSD. Super fast boot." },
  ];

  let allJobs = [];

  // Generate 60 Laptop Images
  for(let i=0; i<60; i++) {
    let brand = laptopBrands[Math.floor(Math.random() * laptopBrands.length)];
    let repair = laptopRepairs[Math.floor(Math.random() * laptopRepairs.length)];
    let img = laptopImgs[Math.floor(Math.random() * laptopImgs.length)];
    allJobs.push({ type: `${brand} Laptop`, title: repair.title, desc: repair.desc, img: img });
  }

  // Generate 20 Printer Images
  for(let i=0; i<20; i++) {
    let brand = printerBrands[Math.floor(Math.random() * printerBrands.length)];
    let img = printerImgs[Math.floor(Math.random() * printerImgs.length)];
    allJobs.push({ type: `${brand} Printer`, title: "Laser/Inkjet Servicing", desc: "Logic board fix, paper jam cleared and head cleaned.", img: img });
  }

  // Generate 10 LAN/Cable Images
  for(let i=0; i<10; i++) {
    let img = lanImgs[Math.floor(Math.random() * lanImgs.length)];
    allJobs.push({ type: "Networking", title: "LAN & Router Setup", desc: "Installed Cat6 LAN cables for high-speed seamless internet.", img: img });
  }

  // Generate 10 Indian Shop/Motherboard Images
  for(let i=0; i<10; i++) {
    let img = shopImgs[Math.floor(Math.random() * shopImgs.length)];
    allJobs.push({ type: "Local Shop Repair", title: "Motherboard Chip-Level", desc: "Expert soldering and testing at our Ludhiana repair station.", img: img });
  }

  // Shuffle the 100 array items randomly so it looks natural
  allJobs.sort(() => Math.random() - 0.5);

  // Inject into HTML
  const galleryContainer = document.getElementById("mega-gallery-grid");
  if(galleryContainer) {
    let htmlContent = "";
    allJobs.forEach((job, index) => {
      htmlContent += `
      <div class="repair-card">
          <div class="repair-img-box">
              <span class="repair-badge">Job #${index + 1}</span>
              <img src="${job.img}" alt="${job.title}" loading="lazy">
          </div>
          <div class="repair-details">
              <div class="repair-brand">${job.type}</div>
              <h3 class="repair-title">${job.title}</h3>
              <p class="repair-desc">${job.desc}</p>
          </div>
      </div>
      `;
    });
    galleryContainer.innerHTML = htmlContent;
  }

  // ==========================================
  // 2. SCROLL REVEAL ANIMATION
  // ==========================================
  
  const revealElements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach(function(element) {
    observer.observe(element);
  });

});