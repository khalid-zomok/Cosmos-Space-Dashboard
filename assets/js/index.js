const loadDateBtn = document.getElementById('load-date-btn');
const todayApodBtn = document.getElementById('today-apod-btn');
const apodDateInput = document.getElementById('apod-date-input');
const apodDate = document.getElementById('apod-date');
const apodDataSpan = document.getElementById('apod-data-span')
///////////
const apodImage = document.getElementById('apod-image');
const apodTitle = document.getElementById('apod-title');
const apodDateDetail = document.getElementById('apod-date-detail');
const apodExplanation = document.getElementById('apod-explanation');
const apodCopyright = document.getElementById('apod-copyright')
const apodDateInfo = document.getElementById('apod-date-info')
const apodLoading = document.getElementById('apod-loading')
const viewFullResolutionBtn = document.getElementById('viewFullResolutionBtn')

const todayInSpace = document.getElementById('today-in-space');
const launches = document.getElementById('launches');
const planets = document.getElementById('planets');
//////////
const todayInSpaceLink = document.querySelector('[data-section="today-in-space"]');
const launchesLink = document.querySelector('[data-section="launches"]');
const planetsLink = document.querySelector('[data-section="planets"]');
///////////
const sections = [todayInSpace, launches, planets];
const links = [todayInSpaceLink, launchesLink, planetsLink]
// function to show section
const showSection = (targetSection) => {
    sections.forEach(section => {
        if (section === targetSection) {
            section.classList.remove('hidden'); // Show the chosen one
        } else {
            section.classList.add('hidden');    // Hide the others
        }
    });
}
// function to update Active link
const showActiveLinks = (targetLink) => {
    links.forEach(link => {
        if (link === targetLink) {
            link.classList.add('bg-blue-500/10', 'text-blue-400'); // Show the chosen one
            link.classList.remove('text-slate-300', 'hover:bg-slate-800');
        } else {
            link.classList.remove('bg-blue-500/10', 'text-blue-400');    // Hide the others
            link.classList.add('text-slate-300', 'hover:bg-slate-800');
        }
    });
}
// function to get the day 
const getDay = () => {

}

const getDayData = async (inputTime) => {

    apodLoading.classList.remove('hidden');
    apodImage.classList.add('hidden');
    apodTitle.textContent = 'Loading';
    apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>Loading</span>`
    apodExplanation.textContent = 'Loading Explanation';
    apodDateInfo.textContent = 'Loading';

    const time = typeof inputTime === 'string' ? new Date(inputTime + 'T00:00:00') : inputTime;

    try {
        const options = { month: 'short', day: 'numeric', year: 'numeric' };
        const year = time.getFullYear();
        const month = String(time.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
        const day = String(time.getDate()).padStart(2, '0');
        // 2. Create the yyyymmdd for the API (This is now perfectly local)
        const yyyymmdd = `${year}-${month}-${day}`;
        // 3. Create the mmddyyyy for the UI
        const mmddyyyy = time.toLocaleDateString('en-US', options);
        apodDataSpan.textContent = mmddyyyy; // Outputs: Dec 28, 2025
        const data = await getAPOD(`https://api.nasa.gov/planetary/apod?api_key=YCsoAKrQaPDPJjlvqkYhXysqzuLU32GotEUoIwlh&date=${yyyymmdd}`);

        apodImage.setAttribute('src', data.url);
        apodTitle.textContent = data.title;
        apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date}</span>`
        apodExplanation.textContent = data.explanation;
        apodCopyright.textContent = data.copyright ? `© ${data.copyright}` : ''
        apodDateInfo.textContent = yyyymmdd;
        apodDate.textContent = `Astronomy Picture of the Day - ${mmddyyyy}`
        viewFullResolutionBtn.setAttribute('data-hdurl', data.hdurl || data.url);



    } catch (error) {
        console.error("Loading failed", error);
    } finally {
        apodLoading.classList.add('hidden');
        apodImage.classList.remove('hidden');
    }
}
// load data function
const loadDate = () => {




}





apodDateInput.addEventListener('change', (e) => {
    e.preventDefault();

    const inputValue = apodDateInput.value;

    if (inputValue) {
        const dateObj = new Date(inputValue + 'T00:00:00');

        // 3. Format it
        const formattedDate = dateObj.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });

        apodDataSpan.textContent = formattedDate;

    }
})

//Update your event listeners
todayInSpaceLink.addEventListener('click', (e) => {
    e.preventDefault();
    showSection(todayInSpace);
    showActiveLinks(todayInSpaceLink);

});

launchesLink.addEventListener('click', (e) => {
    e.preventDefault();
    showSection(launches);
    showActiveLinks(launchesLink);

});

planetsLink.addEventListener('click', (e) => {
    e.preventDefault();
    showSection(planets);
    showActiveLinks(planetsLink);
});


// today button listener 
todayApodBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const today = new Date()
    getDayData(today);

})

// load data button

loadDateBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const time = apodDateInput.value;
    getDayData(time);
})



// view Full Resolution Btn
viewFullResolutionBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const hdUrl = viewFullResolutionBtn.getAttribute('data-hdurl');

    if (hdUrl) {
        // '_blank' opens the link in a new tab
        window.open(hdUrl, '_blank');
    }

})







async function getAPOD(link) {
    try {
        const response = await fetch(link);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log(data);
        return data;
    } catch (error) {
        console.log('Error fetching data:', error);
    }
}



const today = new Date();
// 1. Format today's date to YYYY-MM-DD
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, '0');
const day = String(today.getDate()).padStart(2, '0');
const yyyymmdd = `${year}-${month}-${day}`;

// 2. Set the input value
// Using .value is more reliable than setAttribute for inputs
apodDateInput.value = yyyymmdd;

// 3. Set the max attribute so users can't pick the future
apodDateInput.max = yyyymmdd;

// 4. Call your function
getDayData(today);




/////////////////////////////////////////// plants section ///////////////////////////////////////////////
const allPlanets = document.querySelectorAll('[data-planet-id]');
const planetDetailImage = document.getElementById('planet-detail-image');
const planetDetailName = document.getElementById('planet-detail-name');
const planetDetailDescription = document.getElementById('planet-detail-description');
const planetDistance = document.getElementById('planet-distance');
const planetRadius = document.getElementById('planet-radius');
const planetMass = document.getElementById('planet-mass');
const planetDensity = document.getElementById('planet-density');
const planetOrbitalPeriod = document.getElementById('planet-orbital-period');
const planetRotation = document.getElementById('planet-rotation');
const planetMoons = document.getElementById('planet-moons');
const planetGravity = document.getElementById('planet-gravity');
const planetDiscoverer = document.getElementById('planet-discoverer');
const planetDiscoveryDate = document.getElementById('planet-discovery-date');
const planetBodyType = document.getElementById('planet-body-type');
const planetVolume = document.getElementById('planet-volume');
const planetPerihelion = document.getElementById('planet-perihelion');
const planetAphelion = document.getElementById('planet-aphelion');
const planetInclination = document.getElementById('planet-inclination');
const planetAxialTilt = document.getElementById('planet-axial-tilt');
const planetTemp = document.getElementById('planet-temp');
const planetEscape = document.getElementById('planet-escape');
const planetEccentricity = document.getElementById('planet-eccentricity');
const planetFacts = document.getElementById('planet-facts');

const formatDistance = (value) => {
    if (!value) return "N/A";

    // 1. Divide by 1,000,000
    const millions = value / 1000000;

    // 2. Use .toFixed(1) to round to one decimal place
    // 3. Add the "M km" suffix
    return `${millions.toFixed(1)}M km`;
};



const formatMass = (data) => {
    if (!data.mass.massValue || !data.mass.massExponent) return "N/A";

    // 1. Round the value to 2 decimal places
    const roundedValue = data.mass.massValue.toFixed(2);

    // 2. Use the exponent provided by the API
    const exponent = data.mass.massExponent;

    // 3. Return the formatted string with the 'times' symbol (×) and superscript
    return `${roundedValue} × 10${formatExponent(exponent)} kg`;
};
const formatExponent = (num) => {
    const superscripts = {
        '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
        '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹'
    };
    return String(num).split('').map(char => superscripts[char] || char).join('');
};
const formattedDensity = (rawDensity) => `${rawDensity.toFixed(2)} g/cm³`;

const toUnicodeScientific = (val, exp, unit) => {
    const chars = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
    const superExp = String(exp).split('').map(c => chars[c]).join('');

    return `${val.toFixed(2)} × 10${superExp} ${unit}`;
}


let globalPlanetData = []; // This "holds" the data for everyone to use

// 1. Fetch everything when the page loads
const getAllPlanets = async () => {
    const response = await fetch('https://solar-system-opendata-proxy.vercel.app/api/planets');
    const data = await response.json();
    globalPlanetData = data.bodies; // Save it here!
}

// 2. The Event Listener uses the "Saved" data
allPlanets.forEach(planet => {
    planet.addEventListener('click', (e) => {
       if (!globalPlanetData || globalPlanetData.length === 0) {
        console.warn("Data is still loading, please wait...");
        return; // Stop the function here
    }
    const planetId = planet.dataset.planetId;
    const match = globalPlanetData.find(p => p.englishName.toLowerCase() === planetId);

        if (match) {
            console.log("Found data for:", match.englishName);
            console.log("Found data for:", match);
            planetDetailImage.setAttribute('src', match.image);
            planetDetailName.textContent = match.englishName;
            planetDetailDescription.textContent = match.description;
            planetDistance.textContent = formatDistance(match.semimajorAxis);
            planetRadius.textContent = Math.trunc(match.meanRadius);
            planetMass.textContent = formatMass(match);
            planetDensity.textContent = formattedDensity(match.density);
            planetOrbitalPeriod.textContent = `${(match.sideralOrbit).toFixed(2)} days`;
            planetRotation.textContent = `${match.sideralRotation.toFixed(2)} hours`;
            planetMoons.textContent = match.moons ? match.moons.length : 0;
            planetGravity.textContent = `${match.gravity} m/s²`;
            planetDiscoverer.textContent = match.discoveredBy ? match.discoveredBy : 'Known since antiquity';
            planetDiscoveryDate.textContent = match.discoveryDate ? match.discoveryDate : 'Ancient times';
            planetBodyType.textContent = match.bodyType;
            planetVolume.textContent = toUnicodeScientific(match.vol.volValue, match.vol.volExponent, 'km³');
            planetPerihelion.textContent = `${(match.perihelion / 1000000).toFixed(1)}M km`
            planetAphelion.textContent = `${(match.aphelion / 1000000).toFixed(1)}M km`
            planetInclination.textContent = match.inclination ? `${match.inclination}°` : 'N/A'
            planetAxialTilt.textContent = `${match.axialTilt.toFixed(2)}°`
            planetTemp.textContent = `${match.avgTemp}°C`
            planetEscape.textContent = `${(match.escape / 1000).toFixed(2)}Km/s`
            planetEccentricity.textContent = match.eccentricity
            planetFacts.innerHTML = ` <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Mass:${formatMass(match)}</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Surface gravity:${match.gravity} m/s²</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Density: ${formattedDensity(match.density)}</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Axil Tilt : ${match.axialTilt.toFixed(2)}° </span
                    >
                  </li>
            `
        }
    });
});

getAllPlanets(); // Run the initial fetch


///////////////////////////////////// lunches //////////////////////

const featuredLaunch = document.getElementById('featured-launch');
const launchesGrid = document.getElementById('launches-grid');



function getDateAndTimeArray(isoString) {
  const date = new Date(isoString);

  const options = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC'
  };

  const parts = new Intl.DateTimeFormat('en-US', options).formatToParts(date);
  
  // Extracting parts to build custom strings
  const month = parts.find(p => p.type === 'month').value;
  const day = parts.find(p => p.type === 'day').value;
  const year = parts.find(p => p.type === 'year').value;
  const hour = parts.find(p => p.type === 'hour').value;
  const minute = parts.find(p => p.type === 'minute').value;
  const dayPeriod = parts.find(p => p.type === 'dayPeriod').value;

  const dateString = `${month} ${day}, ${year}`;
  const timeString = `${hour}:${minute} ${dayPeriod} UTC`;

  return [dateString, timeString];
}

const featuredLaunchDisplay = async ()=>{
    const data = await getUpcomingLaunches();
    console.log(data.results);
    featuredLaunch.innerHTML =`<div
              class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
            >
              <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              ></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span
                        class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                      >
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span
                        class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                      >
                        Go
                      </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">
                      ${data.results[0].name}
                    </h3>
                    <div
                      class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                    >
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>${data.results[0].launch_service_provider.name}</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span>Starship</span>
                      </div>
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-calendar"></i>
                          Launch Date
                        </p>
                        <p class="font-semibold">${getDateAndTimeArray(data.results[0].net)[0]}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-clock"></i>
                          Launch Time
                        </p>
                        <p class="font-semibold">${getDateAndTimeArray(data.results[0].net)[1]}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p class="font-semibold text-sm">${data.results[0].pad.location.name}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p class="font-semibold">${data.results[0].pad.location.country.name}</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                      ${data.results[0].mission.description}
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="far fa-heart"></i>
                      </button>
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="relative">
                  <div
                    class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                  >
                    <img src="${data.results[0].image.image_url}" alt="Long March 7A | Unknown Payload" class="w-full h-full object-cover" onerror="this.onerror=null; this.src='/images/launch-placeholder.png';">
                    <div
                      class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                    ></div>
                  </div>
                </div>
              </div>
            </div>`;

    let box ='';
    for(let i = 1 ; i < data.results.length; i++){
        box +=  `<div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
             <div class="relative h-48 overflow-hidden bg-slate-900/50">
                    <img src="${data.results[i].image.image_url}" alt="Falcon 9 Block 5 | Starlink Group 6-88" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" onerror="this.onerror=null; this.src='/images/launch-placeholder.png';">
                    <div class="absolute top-3 right-3">
                        <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                            Go
                        </span>
                    </div>
                </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${data.results[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${data.results[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${getDateAndTimeArray(data.results[i].net)[0]}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${getDateAndTimeArray(data.results[i].net)[1]}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${data.results[i].rocket.configuration.name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${data.results[i].pad.location.name}</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>`
    }
    launchesGrid.innerHTML = box;

}

const getUpcomingLaunches = async ( ) => {
  try {
    const response = await fetch('https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10');

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.log('Error fetching data:', error);
  }
}

featuredLaunchDisplay();

