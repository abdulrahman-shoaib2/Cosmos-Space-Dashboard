//
const menuToggle = document.getElementById("menuBtn");
const model = document.getElementById("model");
const modelAside = document.querySelector("#model aside");
const tabsBtnGroup = document.querySelectorAll(".nav-body .tab-btn");
const tabsGroup = document.querySelectorAll("#tabsGroup .main-body");
const todayImg = document.getElementById("todayImg");
const imgViewLink = document.getElementById("imgViewLink");
const todayTitle = document.getElementById("todayTitle");
const fileType = document.getElementById("type");
const todayImgDateList = document.querySelectorAll(".todayImgdate");
const imgExplanation = document.getElementById("explanation");
const loadingElm = document.getElementById("loading-screen");

// loadingElm.classList.replace('d-none','d-flex')
const KEY = "0tvIvS8qghqqvqKtiUV4s695fF0HlW9M9xmtFP8c";

let planetBtnGroup =[];

const detailsSection = document.querySelector(".details-section");

const todyImgBtn = document.getElementById("todyImgBtn");
const loadBtn = document.getElementById("loadBtn");
const selectedDateInput = document.getElementById("selectedDate");
const dateInputLabel = document.querySelector('[for="dateInput"]');

const dateInput = document.getElementById("dateInput");

let currentSelectedDate = " ";

let planetList = [];

// if (localStorage.getItem("planetList")) {
//   planetList = JSON.parse(localStorage.getItem("planetList"));
// }

function btnGroup(planets){
  for(let i = 0 ; i< planetBtnGroup.length; i++){
  planetBtnGroup[i].addEventListener('click',function(){
    displayPlanetDetails(planets[i])
  })
}
}

loadBtn.addEventListener("click", function () {
  console.log(dateInput.value);
  fetchAPOD(dateInput.value);
});

todyImgBtn.addEventListener("click", function () {
  fetchAPOD();
  console.log("hi");
});
for (let i = 0; i < tabsBtnGroup.length; i++) {
  tabsBtnGroup[i].addEventListener("click", function () {
    changeTabTo(i);
    hideModel()
  });
}

menuToggle.addEventListener("click", function () {
  if (model.classList.contains("as-hidden")) {
    showModel();
  } else {
    hideModel();
  }
  model.addEventListener("click", function (e) {
    if (e.target == model) {
      hideModel();
    }
  });
});

function changeTabTo(currentTab) {
  for (let x = 0; x < tabsGroup.length; x++) {
    if (tabsGroup[x].classList.contains("active-tab")) {
      tabsBtnGroup[x].classList.remove("active");
      tabsGroup[x].classList.remove("active-tab");
    }
  }
  tabsBtnGroup[currentTab].classList.add("active");
  tabsGroup[currentTab].classList.add("active-tab");
}

function showModel() {
  model.style.cssText = `
        background: color-mix(in srgb, black 40%, transparent );
        transform: translateX(0%);
        width: 100vw;
        height: 100vh;
      `;
  modelAside.style.cssText = `
        transform: translateX(0%);
      `;
}
function hideModel() {
  model.style.cssText = `
      background: transparent;
      transform: translateX(-100%);
      width: fit-content;
      height: 100vh;
    `;
  modelAside.style.cssText = `
      transform: translateX(-1000%);
    `;
}

async function fetchAPOD(byDate = "") {
  try {
    let response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${KEY}${
      byDate ? "&date=" + byDate : ""
    }`);
    if (response.ok == true) {
      let backEndData = await response.json();
      displayAPOD(backEndData);
      loadingElm.classList.replace("d-flex", "d-none");
    } else {
      throw new Error("faild to fetch products");
    }
  } catch (error) {
    console.error("Error");
  } finally {
    console.log("done");
  }
}

function displayAPOD(image) {
  todayImg.src = image.url;
  imgViewLink.href = image.hdurl;
  todayTitle.innerText = image.title;
  fileType.innerText = image.media_type;
  imgExplanation.innerText = image.explanation;
  dateInput.value = image.date;
  const dateList = image.date.split("-");

  for (let i = 0; i < todayImgDateList.length; i++) {
    todayImgDateList[i].innerText =
      getMonth(Number(dateList[1])) + " " + dateList[2] + ", " + dateList[0];
  }
}
function getMonth(monthNumber) {
  let month = "";
  switch (monthNumber) {
    case 1:
      month = "January";

      break;
    case 2:
      month = "February";

      break;
    case 3:
      month = "March";

      break;
    case 4:
      month = "April";

      break;
    case 5:
      month = "May";

      break;
    case 6:
      month = "June";

      break;
    case 7:
      month = "July";

      break;
    case 8:
      month = "August";

      break;
    case 9:
      month = "September";

      break;
    case 10:
      month = "October";

      break;
    case 11:
      month = "November";

      break;
    case 12:
      month = "December";

      break;

    default:
      break;
  }
  return month;
}

async function fetchUpcomingLanches() {
  try {
    let response = await fetch(`https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`);
    
    if (response.ok == true) {
      let backEndData = await response.json();
      displayUpcomingLanches(backEndData.results);
    } else {
      throw new Error("faild to fetch products");
    }
  } catch (error) {
    console.error("Error");
  } finally {
    console.log("done");
  }
}

function displayUpcomingLanches(lanches) {
  let mmonth = Number(lanches[0].net.split("T")[0].split("-")[1]);
  let mtext = getMonth(mmonth);
  let dday = new Date(lanches[0].net.split("T")[0]);
  let dtext = dday.toLocaleDateString("en-US", { weekday: "long" });
  let hour = lanches[0].net.split("T")[1].split(":", 2)[0];
  let minute = lanches[0].net.split("T")[1].split(":", 2)[1];
  //  let minute = lanches[0].net.split('T')[1].split('T')[1].split(':',2)[1];

  let box = "";

  detailsSection.innerHTML = `
                      <div class="details-inner p-4 w-100 h-100">
                    <div class="row p-1 d-flex g-4 align-items-stretch">
                      <div class="left-section col-12 col-lg-6">
                        <div class="left-inner d-flex flex-column row-gap-3">
                          <div class="d-flex gap-4 align-items-center">
                            <span
                              class="left-badge py-1 px-3 rounded-pill as-fsa4 as-ff1 as-blue400 fw-semibold"
                              ><i class="fa-solid fa-star me-2 py-1"></i
                              >Featured Launch</span
                            >
                            <span
                              class="as-fsa4 as-ff1 ${
                                lanches[0].status.abbrev == "Go"
                                  ? "as-emerald400"
                                  : "as-yellow400"
                              } fw-semibold"
                              >${lanches[0].status.abbrev}</span
                            >
                          </div>
                          <h2 class="text-white fw-bold as-fsc1 text-wrap">
                            ${lanches[0].name}
                          </h2>
                          <div
                            class="d-flex flex-column flex-lg-row flex-wrap row-gap-3"
                          >
                            <span class="as-slate400 d-flex align-items-center"
                              ><i class="fa-solid fa-building me-2"></i
                              ><span
                                >${
                                  lanches[0].launch_service_provider.name
                                }</span
                              ></span
                            >
                            <span class="as-slate400 d-flex align-items-center"
                              ><i class="fa-solid fa-rocket me-2"></i
                              ><span>${
                                lanches[0].rocket.configuration.name
                              }</span></span
                            >
                          </div>
                          <div class="days-to-Launch d-flex justify-content-center align-items-center p-3 align-self-start gap-2 rounded-4">
                            <i class="fa-solid fa-clock as-fsb6 as-blue400"></i>
                            <div class="d-flex flex-column">
                              <span class="as-fsb2 as-ff1 as-blue400">${
                                lanches[0].pad.location.celestial_body.length_of_day.split(
                                  " "
                                )[0]
                              }</span>
                              <span class="as-fsa2 as-ff1 fw-bold as-slate400">Days Until Launch</span>
                            </div>
                          </div>
                          <div class="d-flex flex-nowrap flex-column row-gap-3">
                            <div class="item col-12">
                              <div
                                class="d-flex g-3 flex-column flex-md-row align-items-stretch gap-3"
                              >
                                <div class="item col-12 col-md-6">
                                  <div
                                    class="inner rounded-4 p-3 d-flex flex-column gap-2 h-100"
                                  >
                                    <span class="as-slate400 as-fsa2"
                                      ><i class="fa-solid fa-calendar me-2"></i
                                      >Launch Date</span
                                    >
                                    <h3 class="as-fsa6 text-white">
                                      ${dtext}, ${mtext} ${
    lanches[0].net.split("T")[0].split("-")[2]
  }, ${lanches[0].net.split("T")[0].split("-")[0]}
                                    </h3>
                                  </div>
                                </div>
                                <div class="item col-12 col-md-6">
                                  <div
                                    class="inner rounded-4 p-3 d-flex flex-column gap-2 h-100"
                                  >
                                    <span class="as-slate400 as-fsa2"
                                      ><i class="fa-solid fa-clock me-2"></i
                                      >Launch Time</span
                                    >
                                    <h3 class="as-fsa6 text-white">
                                      ${hour}:${minute} ${
    Number(hour) >= 12 ? "PM" : "AM"
  } UTC
                                    </h3>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div class="item col-12">
                              <div
                                class="d-flex flex-column flex-md-row align-items-stretch gap-3"
                              >
                                <div class="item col-12 col-md-6">
                                  <div
                                    class="inner rounded-4 p-3 d-flex flex-column gap-2 h-100"
                                  >
                                    <span class="as-slate400 as-fsa2"
                                      ><i
                                        class="fa-solid fa-location-dot me-2"
                                      ></i
                                      >Location</span
                                    >
                                    <h3 class="as-fsa1 text-white">
                                      ${lanches[0].pad.location.name}
                                    </h3>
                                  </div>
                                </div>
                                <div class="item col-12 col-md-6">
                                  <div
                                    class="inner rounded-4 p-3 d-flex flex-column gap-2 h-100"
                                  >
                                    <span class="as-slate400 as-fsa2"
                                      ><i class="fa-solid fa-globe me-2"></i
                                      >Country</span
                                    >
                                    <h3 class="as-fsa6 text-white">${
                                      lanches[0].pad.country.name
                                    }</h3>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <p class="as-slate300">
                            ${lanches[0].mission.description}
                          </p>
                          <div
                            class="d-flex align-items-stretch flex-column flex-md-row justify-content-md-between gap-2"
                          >
                            <button
                              class="as-bgblue500 text-white col-6 col-md-9 border-0 py-2 rounded-4 text-nowrap as-btnblue px-3"
                            >
                              <i class="fa-solid fa-info-circle me-2 py-2"></i>
                              View Full Details
                            </button>
                            <div
                              class="d-flex gap-1 align-self-end align-self-md-center"
                            >
                              <button
                                type="button"
                                title="s"
                                class="as-bgslate700 as-btn border-0 text-white rounded-3 px-3 py-2"
                              >
                                <i class="fa-regular fa-heart py-2"></i>
                              </button>
                              <button
                                type="button"
                                title="s"
                                class="as-bgslate700 as-btn border-0 text-white rounded-3 px-3 py-2"
                              >
                                <i class="fa-solid fa-bell py-2"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div class="right-section col-12 col-lg-6">
                        <div
                          class="img-container h-100 position-relative rounded-4 overflow-hidden"
                        >
                          <div
                            class="layer position-absolute top-0 start-0 end-0 bottom-0"
                          ></div>
                          <img
                            class="w-100 h-100 d-block rounded-4 object-fit-cover"
                            src="${lanches[0].image.image_url}"
                            alt=""
                          />
                        </div>
                      </div>
                    </div>
                  </div>
  `;

  for (let i = 1; i < lanches.length; i++) {
    let monthNumber = Number(lanches[i].net.split("T")[0].split("-")[1]);
    let monthName = getMonth(monthNumber);

    let dayName = getDayName(lanches[i].net.split("T")[0], "short");
    box += `                    <div class="item col-12 col-lg-6 col-xl-4">
                      <a
                        href=""
                        class="d-flex flex-column  inner w-100 h-100 border border-1 rounded-4 as-border-slate700 overflow-hidden"
                      >
                        <div
                          class="item-image w-100 overflow-hidden position-relative ratio ratio-21x9"
                        >
                        <img
                          class="w-100 object-fit-cover d-block"
                          src="${lanches[i].image.image_url}"
                          alt=""
                        />
                          <div class='position-absolute w-100 text-end text-white p-3 top-0 end-0'>
                            <span>${lanches[i].status.abbrev}</span>
                          </div>
                        </div>
                        <div
                          class="item-body flex-grow-1  as-slate400 d-flex flex-column p-3 gap-3"
                        >
                          <h2 class="text-white as-fsa8 as-ff1">
                            ${lanches[i].name}
                          </h2>
                          <div class="d-flex flex-column mt-auto as-fsa4 as-ff1 gap-2">
                            <span
                              ><i class="fa-solid fa-building me-2"></i
                              >${lanches[i].launch_service_provider.name}</span
                            >
                            <span
                              ><i class="fa-solid fa-calendar me-2"></i>${dayName}, ${monthName} ${
      lanches[i].net.split("T")[0].split("-")[2]
    }, ${lanches[i].net.split("T")[0].split("-")[0]}</span
                            >
                            <span
                              ><i class="fa-solid fa-clock me-2"></i>${
                                lanches[i].net.split("T")[1].split(":", 2)[0]
                              }:${
      lanches[i].net.split("T")[1].split(":", 2)[1]
    } ${
      Number(lanches[i].net.split("T")[1].split(":", 2)[0]) >= 12 ? "PM" : "AM"
    } UTC</span
                            >
                            <span
                              ><i class="fa-solid fa-rocket me-2"></i>${
                                lanches[i].rocket.configuration.name
                              }</span
                            >
                            <span
                              ><i class="fa-solid fa-location-dot me-2"></i
                              >${lanches[i].pad.location.name}</span
                            >
                          </div>
                          <div
                            class="d-flex justify-content-center align-items-stretch border-top border-1 as-border-slate700 pt-3 gap-2"
                          >
                            <button
                              type="button"
                              class="flex-grow-1 item-btn as-btn border-0 as-bgslate700 text-white as-fsa4 as-ff1 py-2 rounded-3 fw-semibold"
                              title="details"
                            >
                              Details
                            </button>
                            <button
                              type="button"
                              title="s"
                              class="as-bgslate700 as-btn border-0 text-white rounded-3 px-3 py-2"
                            >
                              <i class="fa-regular fa-heart"></i>
                            </button>
                          </div>
                        </div>
                      </a>
                    </div>`;
  }
  document.getElementById("launches-list").innerHTML = box;
}

function getDayName(day, type) {
  let daydate = new Date(day);
  return daydate.toLocaleDateString("en-US", { weekday: type });
}

async function fetchplanets() {
  try {
    let response = await fetch(
      `https://solar-system-opendata-proxy.vercel.app/api/planets`
    );
    if (response.ok == true) {
      let backEndData = await response.json();
      displayPlanets(backEndData.bodies);
      planetBtnGroup = document.querySelectorAll('.planetBtn')
      btnGroup(backEndData.bodies)
      planetList.push(backEndData.bodies[0]);
      localStorage.setItem("planetList", JSON.stringify(planetList));
    } else {
      throw new Error("faild to fetch products");
    }
  } catch (error) {
    console.error("Error");
  } finally {
    console.log("done");
  }
}

function displayPlanets(planets) {
  let cartona = "";
  let tbody = "";
  for (let i = 0; i < planets.length; i++) {
    let formatted = new Intl.NumberFormat("en-US").format(planets[i].meanRadius*2);
    let avgDistance = planets[i].semimajorAxis;
    let avgAU = avgDistance / 149597870;
    let tagClr = 'blue-badge';
    console.log()
    if(planets[i].type == 'Ice Giant'){
      tagClr = 'blue-badge';
    }
    else if(planets[i].type == 'Gas Giant'){
      tagClr = 'purple-badge';
    }
    else if(planets[i].type == 'Terrestrial'){
      tagClr = 'orange-badge';
    }
    cartona += `<div class="item col-6 col-md-3 col-xl">
                    <div
                      class="inner planetBtn rounded-4 d-flex flex-column align-items-center p-3 border border-1 ${planets[i].englishName.toLowerCase()} as-items-container as-border-slate700 text-center" data-planetName='${planets[i].englishName.toLowerCase()}'
                    >
                      <div
                        class="planet-img overflow-visible rounded-circle mb-4"
                      >
                        <img
                          class="w-100 object-fit-cover"
                          src="${planets[i].image}"
                          alt=""
                        />
                      </div>
                      <h2 class="as-fsa4 as-ff1 text-white">${
                        planets[i].name
                      }</h2>
                      <span class="as-fsa2 as-ff1 as-slate400">${avgAU.toFixed(
                        2
                      )} AU</span>
                    </div>
                  </div>`;

    tbody += `
                          <tr>
                            <th
                              class="d-flex align-items-center justify-content-start gap-3 ps-5"
                            >
                              <span class="planet-color ${planets[i].englishName.toLowerCase()} rounded-circle"></span>
                              ${planets[i].name}
                            </th>
                            <td>${avgAU.toFixed(2)}</td>
                            <td>${formatted}</td>
                            <td>${((planets[i].mass.massValue*10**planets[i].mass.massExponent)/(5.972*10**24)).toFixed(3)} </td>
                            <td>${(planets[i].sideralOrbit / 365.25).toFixed(1)<1?(planets[i].sideralOrbit).toFixed(1)+ ' days':(planets[i].sideralOrbit / 365.25).toFixed(1)+' years'}</td>
                            <td>${planets[i].moons?planets[i].moons.length:'0'}</td>
                            <td>
                              <span
                                class="table-badge ${tagClr} px-2 py-1 as-fsa2 as-ff1 rounded-2"
                                >${planets[i].type}</span
                              >
                            </td>
                          </tr>
    `;
  }
  document.getElementById("planet-list").innerHTML = cartona;
  document.getElementById("planets-info").innerHTML = tbody;
  displayPlanetDetails(planets[0]);
}
function displayPlanetDetails(planet) {
  document.getElementById("left-inner").innerHTML = `
                          <div class="d-flex flex-column flex-md-row">
                        <div
                          class="planet-container col-12 col-md-6 d-flex justify-content-center align-items-center"
                        >
                          <div class="planet-img">
                            <img
                              class="object-fit-cover w-100 h-100 d-block"
                              src="${planet.image}"
                              alt=""
                            />
                          </div>
                        </div>
                        <div class="d-flex flex-column col-12 col-md-6">
                          <div
                            class="d-flex align-items-center justify-content-between mb-3"
                          >
                            <h2>${planet.name}</h2>
                            <button
                              type="button"
                              title="s"
                              class="as-bgslate700 as-btn border-0 text-white rounded-3 px-2 py-2"
                            >
                              <i class="fa-regular fa-heart mx-1 py-1"></i>
                            </button>
                          </div>
                          <p class="as-slate300">
                            ${planet.description}
                          </p>
                        </div>
                      </div>
                      <div class="row g-3">
                      <div class="item col-6">
                        <div class="inner p-3 rounded-3">
                          <span class="as-fsa2 as-ff1 as-slate400 mb-2"
                            ><i class="fa-solid fa-ruler me-1"></i>Semimajor
                            Axis</span
                          >
                          <h2 class="as-fsa8 as-ff1">${(
                            planet.semimajorAxis / 1000000
                          ).toFixed(1)}M km</h2>
                        </div>
                      </div>
                        <div class="item col-6">
                          <div class="inner p-3 rounded-3">
                            <span class="as-fsa2 as-ff1 as-slate400 mb-2"
                              ><i class="fa-solid fa-circle me-1"></i>Mean Radius</span
                            >
                            <h2 class="as-fsa8 as-ff1">${
                              planet.meanRadius
                            } km</h2>
                          </div>
                        </div>
                        <div class="item col-6">
                          <div class="inner p-3 rounded-3">
                            <span class="as-fsa2 as-ff1 as-slate400 mb-2"
                              ><i class="fa-solid fa-ruler me-1"></i>Mass</span
                            >
                            <h2 class="as-fsa8 as-ff1">${
                              planet.mass.massValue
                            } x 10^${planet.mass.massExponent} kg</h2>
                          </div>
                        </div>
                        <div class="item col-6">
                          <div class="inner p-3 rounded-3">
                            <span class="as-fsa2 as-ff1 as-slate400 mb-2"
                              ><i class="fa-solid fa-ruler me-1"></i>Density</span
                            >
                            <h2 class="as-fsa8 as-ff1">${
                              planet.density
                            } g/cm³</h2>
                          </div>
                        </div>
                        <div class="item col-6">
                          <div class="inner p-3 rounded-3">
                            <span class="as-fsa2 as-ff1 as-slate400 mb-2"
                              ><i class="fa-solid fa-ruler me-1"></i>Orbital Period</span
                            >
                            <h2 class="as-fsa8 as-ff1">${planet.sideralOrbit.toFixed(
                              2
                            )} days</h2>
                          </div>
                        </div>
                        <div class="item col-6">
                          <div class="inner p-3 rounded-3">
                            <span class="as-fsa2 as-ff1 as-slate400 mb-2"
                              ><i class="fa-solid fa-ruler me-1"></i>Rotation Period</span
                            >
                            <h2 class="as-fsa8 as-ff1">${
                              planet.sideralRotation
                            } hours</h2>
                          </div>
                        </div>
                        <div class="item col-6">
                          <div class="inner p-3 rounded-3">
                            <span class="as-fsa2 as-ff1 as-slate400 mb-2"
                              ><i class="fa-solid fa-ruler me-1"></i>Moons</span
                            >
                            <h2 class="as-fsa8 as-ff1">${
                              planet.moons?planet.moons.length:'0'
                            }</h2>
                          </div>
                        </div>
                        <div class="item col-6">
                          <div class="inner p-3 rounded-3">
                            <span class="as-fsa2 as-ff1 as-slate400 mb-2"
                              ><i class="fa-solid fa-ruler me-1"></i>Density</span
                            >
                            <h2 class="as-fsa8 as-ff1">${
                              planet.gravity
                            } m/s²</h2>
                          </div>
                        </div>

                        </div>
  `;
  document.getElementById("right-inner").innerHTML = `
                          <div
                        class="as-items-container rounded-4 border border-1 p-4"
                      >
                        <h2 class="as-fsa6 as-ff1 mb-3">
                          <i class="fa-solid fa-award as-purple400"></i>
                          Discovery Info
                        </h2>
                        <div class="d-flex flex-column gap-2">

                          <div
                            class="d-flex justify-content-between as-fsa4 as-ff1 border-bottom border-1 as-border-slate700 py-2"
                          >
                            <span class="as-slate400">Discovered By</span>
                            <span class="text-white fw-semibold"
                              >${planet.discoveredBy}</span
                            >
                          </div>
                          <div
                            class="d-flex justify-content-between as-fsa4 as-ff1 border-bottom border-1 as-border-slate700 py-2"
                          >
                            <span class="as-slate400">Discovered By</span>
                            <span class="text-white fw-semibold"
                              >${planet.discoveryDate}</span
                            >
                          </div>
                          <div
                            class="d-flex justify-content-between as-fsa4 as-ff1 border-bottom border-1 as-border-slate700 py-2"
                          >
                            <span class="as-slate400">Body Type</span>
                            <span class="text-white fw-semibold"
                              >${planet.bodyType}</span
                            >
                          </div>
                          <div
                            class="d-flex justify-content-between as-fsa4 as-ff1 border-bottom border-1 as-border-slate700 py-2"
                          >
                            <span class="as-slate400">Volume</span>
                            <span class="text-white fw-semibold"
                              >${planet.vol.volValue}× 10^${
    planet.vol.volExponent
  } km³</span
                            >
                          </div>

                        </div>
                      </div>
                      <div
                        class="as-items-container rounded-4 border border-1 p-4"
                      >
                        <h2 class="as-fsa6 as-ff1 mb-3">
                          <i class="fa-solid fa-lightbulb as-amber400"></i>
                          Quick Facts
                        </h2>
                        <div class="d-flex flex-column gap-3">

                          <span class="as-slate200 as-fsa4 as-ff1">
                            <i class="fa-solid fa-check me-2 as-emerald500"></i
                            >Mass:${planet.mass.massValue} x 10^${
    planet.mass.massExponent
  } kg</span
                          >
                          <span class="as-slate200 as-fsa4 as-ff1">
                            <i class="fa-solid fa-check me-2 as-emerald500"></i
                            >Surface gravity:${planet.gravity} m/s²</span
                          >
                          <span class="as-slate200 as-fsa4 as-ff1">
                            <i class="fa-solid fa-check me-2 as-emerald500"></i
                            >Density:${planet.density} g/cm³</span
                          >
                          <span class="as-slate200 as-fsa4 as-ff1">
                            <i class="fa-solid fa-check me-2 as-emerald500"></i
                            >Axial tilt:${planet.axialTilt}°</span
                          >
                        </div>
                      </div>
                      <div
                        class="as-items-container rounded-4 border border-1 p-4"
                      >
                        <h2 class="as-fsa6 as-ff1 mb-3">
                          <i class="fa-solid fa-satellite as-purple400"></i>
                          Orbital Characteristics
                        </h2>
                        <div class="d-flex flex-column gap-2">

                          <div
                            class="d-flex justify-content-between as-fsa4 as-ff1 border-bottom border-1 as-border-slate700 py-2"
                          >
                            <span class="as-slate400">Perihelion</span>
                            <span class="text-white fw-semibold"
                              >${(planet.perihelion / 1000000).toFixed(
                                1
                              )}M km</span
                            >
                          </div>
                          <div
                            class="d-flex justify-content-between as-fsa4 as-ff1 border-bottom border-1 as-border-slate700 py-2"
                          >
                            <span class="as-slate400">Aphelion</span>
                            <span class="text-white fw-semibold"
                              >${(planet.aphelion / 1000000).toFixed(
                                1
                              )}M km</span
                            >
                          </div>
                          <div
                            class="d-flex justify-content-between as-fsa4 as-ff1 border-bottom border-1 as-border-slate700 py-2"
                          >
                            <span class="as-slate400">Eccentricity</span>
                            <span class="text-white fw-semibold"
                              >${planet.eccentricity}</span
                            >
                          </div>
                          <div
                            class="d-flex justify-content-between as-fsa4 as-ff1 border-bottom border-1 as-border-slate700 py-2"
                          >
                            <span class="as-slate400">Inclination</span>
                            <span class="text-white fw-semibold"
                              >${planet.inclination}°</span
                            >
                          </div>
                          <div
                            class="d-flex justify-content-between as-fsa4 as-ff1 border-bottom border-1 as-border-slate700 py-2"
                          >
                            <span class="as-slate400">Axial Tilt</span>
                            <span class="text-white fw-semibold"
                              >${planet.axialTilt}°</span
                            >
                          </div>
                          <div
                            class="d-flex justify-content-between as-fsa4 as-ff1 border-bottom border-1 as-border-slate700 py-2"
                          >
                            <span class="as-slate400">Avg Temperature</span>
                            <span class="text-white fw-semibold"
                              >${planet.avgTemp}°C</span
                            >
                          </div>
                          <div
                            class="d-flex justify-content-between as-fsa4 as-ff1 border-bottom border-1 as-border-slate700 py-2"
                          >
                            <span class="as-slate400">Escape Velocity</span>
                            <span class="text-white fw-semibold"
                              >${(planet.escape / 1000).toFixed(2)} km/s</span
                            >
                          </div>
                          <div
                            class="d-flex justify-content-between as-fsa4 as-ff1 border-bottom border-1 as-border-slate700 py-2"
                          >
                            <span class="as-slate400">Perihelion</span>
                            <span class="text-white fw-semibold"
                              >${(planet.perihelion / 1000000).toFixed(
                                1
                              )}M km</span
                            >
                          </div>

                        </div>
                      </div>
                      <button
                        class="as-bgblue500 text-white border-0 py-2 rounded-3 text-nowrap as-btnblue px-3"
                      >
                        <i class="fa-solid fa-book me-2 py-2"></i>
                        Learn More
                      </button>
  `;
}
fetchAPOD();
fetchUpcomingLanches();
fetchplanets();

