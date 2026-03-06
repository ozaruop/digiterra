import { computeHash } from "../utils/fnv1a";

export const SEED_CLIENTS = [
  { id: "client-001", username: "aditya",   password: "aditya123", role: "client", name: "Aditya Sharma",    pan: "ADTSH1234F", createdAt: "2023-01-01T00:00:00Z", createdBy: "system" },
  { id: "client-002", username: "devanshu", password: "dev123",    role: "client", name: "Devanshu Verma",   pan: "DVNVM5678G", createdAt: "2023-01-01T00:00:00Z", createdBy: "system" },
  { id: "client-003", username: "ankit",    password: "ankit123",  role: "client", name: "Ankit Patel",      pan: "ANKPT9012H", createdAt: "2023-02-01T00:00:00Z", createdBy: "system" },
  { id: "client-004", username: "suhail",   password: "suhail123", role: "client", name: "Suhail Khan",      pan: "SUHLK3456J", createdAt: "2023-03-01T00:00:00Z", createdBy: "system" },
  { id: "client-005", username: "priya",    password: "priya123",  role: "client", name: "Priya Mehta",      pan: "PRYMH7890K", createdAt: "2023-04-01T00:00:00Z", createdBy: "system" },
  { id: "client-006", username: "rahul",    password: "rahul123",  role: "client", name: "Rahul Gupta",      pan: "RHLGP2345L", createdAt: "2023-05-01T00:00:00Z", createdBy: "system" },
];

// ── Large pools for realistic generation ──────────────────────────────────────

const FIRST_NAMES = [
  "Aditya","Devanshu","Ankit","Suhail","Priya","Rahul","Rajesh","Sunita","Vijay","Kavita",
  "Ramesh","Anita","Suresh","Deepa","Arjun","Meera","Mohan","Rekha","Dinesh","Pooja",
  "Ashok","Neha","Ravi","Manoj","Vinod","Kiran","Pramod","Usha","Sanjay","Madhuri",
  "Harish","Archana","Ramesh","Anand","Sumit","Tanya","Ritu","Abhijit","Smita","Biplab",
  "Arun","Geeta","Sunil","Shweta","Pankaj","Nandita","Vivek","Shruti","Deepak","Komal",
  "Santosh","Sarita","Mukesh","Vandana","Nitin","Sunanda","Ganesh","Swapna","Hemant","Reena",
  "Ajay","Poonam","Vikas","Shobha","Naresh","Chhaya","Mahesh","Rashmi","Sudhir","Alka",
  "Dhiraj","Mala","Girish","Sudha","Rakesh","Pushpa","Kamal","Lata","Brijesh","Sarla",
  "Yogesh","Geeta","Umesh","Nirmala","Rohit","Sunita","Saurabh","Kamla","Manish","Vimla",
  "Amit","Preeti","Vishal","Meena","Akash","Seema","Gaurav","Renu","Abhishek","Anjali",
  "Naveen","Babita","Lalit","Mamta","Hitesh","Savita","Sandeep","Jamuna","Rajiv","Nisha",
  "Sunil","Asha","Ajit","Urmila","Prem","Sharda","Bharat","Kamini","Sagar","Sumitra",
  "Tarun","Saroj","Nikhil","Manju","Shailesh","Kusum","Arvind","Rita","Kapil","Vinita",
  "Pravin","Sunita","Jitendra","Hema","Chetan","Nalini","Sanjiv","Padma","Hemendra","Shanta",
  "Rajendra","Savitri","Dilip","Ratna","Satish","Gauri","Suresh","Tulsi","Rajan","Indira",
  "Sharad","Malti","Girish","Devika","Balram","Prema","Gopal","Nandini","Harendra","Shakuntala",
];

const LAST_NAMES = [
  "Sharma","Verma","Patel","Khan","Mehta","Gupta","Kumar","Singh","Yadav","Joshi",
  "Mishra","Pandey","Tiwari","Dubey","Shukla","Chauhan","Rajput","Saxena","Srivastava","Agarwal",
  "Nair","Rao","Reddy","Iyer","Pillai","Menon","Krishnan","Rajan","Subramaniam","Venkatesh",
  "Shah","Desai","Modi","Bhatt","Dave","Trivedi","Parikh","Kapoor","Malhotra","Chopra",
  "Bose","Das","Roy","Sen","Chatterjee","Mukherjee","Banerjee","Ghosh","Chakraborty","Dutta",
  "Naik","Gawde","Patil","Shinde","Jadhav","Kulkarni","Chavan","Kadam","Pawar","More",
  "Gill","Dhillon","Sandhu","Grewal","Brar","Sidhu","Mann","Sohal","Randhawa","Sekhon",
  "Lal","Goyal","Garg","Arora","Bajaj","Taneja","Sethi","Bhatia","Anand","Kohli",
  "Sinha","Prasad","Thakur","Dwivedi","Pathak","Bajpai","Upadhyay","Chaturvedi","Tripathi","Shrivastava",
  "Pillai","Iyer","Narayanan","Ramachandran","Sundaram","Venkataraman","Govindan","Balakrishnan","Murugan","Annamalai",
  "Goel","Bansal","Singhal","Mittal","Jain","Khandelwal","Maheshwari","Rathi","Saraf","Kasliwal",
  "Akhtar","Siddiqui","Ansari","Qureshi","Shaikh","Mirza","Rizvi","Hashmi","Naqvi","Zaidi",
  "Mathews","Thomas","George","Varghese","Kurian","Joseph","Philip","Abraham","Isaac","Jacob",
  "Naidu","Raju","Rao","Babu","Murthy","Prasad","Goud","Reddi","Chowdary","Swamy",
];

const DISTRICTS = [
  "Central","North","South","East","West","New Town","Old Quarter",
  "Hill District","River Zone","Coastal Belt","Plains District","Highland Zone",
  "Industrial Quarter","Heritage District","Green Valley","Metro North","Metro South",
  "Eastern Corridor","Western Corridor","Northern Block","Southern Block","Central Zone",
  "Riverside District","Lakeside Zone","Uptown","Downtown","Midtown","Suburban East","Suburban West",
];

const LOCATION_TYPES = [
  "Survey No.", "Khasra No.", "Plot No.", "Khata No.", "RS No.", "Sy No.",
  "Dag No.", "Patta No.", "Hissa No.", "Gata No.",
];

const PROPERTY_TYPES = [
  "Residential Land", "Agricultural Land", "Commercial Plot",
  "Industrial Land", "Mixed-Use Plot", "Vacant Land",
];

const AREAS = [
  60, 80, 100, 120, 150, 180, 200, 240, 300, 360,
  400, 450, 500, 600, 720, 800, 1000, 1200, 1500, 2000,
  2400, 3000, 4000, 5000, 6000, 8000, 10000, 12000, 15000, 20000,
];

// Deterministic pseudo-random using index
const r = (i, mod, offset = 0) => ((i * 2654435761 + offset) >>> 0) % mod;

const L = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const makeId = (i) => {
  const a = L[r(i, 26, 1)];
  const b = L[r(i, 26, 7)];
  const n = 10000 + ((i * 131 + 97) % 89999);
  return `DT-${a}${b}${n}`;
};

const makePAN = (i) => {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return (
    letters[r(i, 26, 3)] +
    letters[r(i, 26, 9)] +
    letters[r(i, 26, 15)] +
    letters[r(i, 26, 21)] +
    letters[r(i, 26, 27)] +
    String(r(i, 9, 1) + 1) +
    String(r(i, 9, 33) + 1) +
    String(r(i, 9, 17) + 1) +
    String(r(i, 9, 41) + 1) +
    letters[r(i, 26, 51)]
  );
};

const START_TS  = new Date("2018-01-01").getTime();
const END_TS    = new Date("2025-12-01").getTime();
const TS_RANGE  = END_TS - START_TS;

export function createSeedData() {
  const properties       = {};
  const history          = [];
  const transferRequests = [];

  const TOTAL = 10000;

  for (let i = 0; i < TOTAL; i++) {
    const firstName  = FIRST_NAMES[r(i, FIRST_NAMES.length, 3)];
    const lastName   = LAST_NAMES[r(i, LAST_NAMES.length, 7)];
    const ownerName  = `${firstName} ${lastName}`;
    const pan        = makePAN(i);
    const area       = AREAS[r(i, AREAS.length, 11)] + r(i, 50, 17);
    const locType    = LOCATION_TYPES[r(i, LOCATION_TYPES.length, 5)];
    const locNum     = 100 + r(i, 9000, 13);
    const block      = `Block ${L[r(i, 26, 19)]}`;
    const location   = `${locType} ${locNum}, ${block}`;
    const district   = DISTRICTS[r(i, DISTRICTS.length, 23)];
    const regTs      = new Date(START_TS + r(i, TS_RANGE, 31)).toISOString();
    const id         = makeId(i);

    const prop = {
      id,
      owner:        ownerName,
      pan,
      area,
      location,
      district,
      state:        "",
      registeredAt: regTs,
      status:       "active",
    };
    prop.hash = computeHash(prop);
    properties[id] = prop;
  }

  // Add transfers for ~200 properties
  const propIds = Object.keys(properties);
  for (let t = 0; t < 200; t++) {
    const idx      = r(t, TOTAL, 37);
    const id       = propIds[idx];
    const prop     = properties[id];
    const newFirst = FIRST_NAMES[r(t, FIRST_NAMES.length, 43)];
    const newLast  = LAST_NAMES[r(t, LAST_NAMES.length, 53)];
    const newOwner = `${newFirst} ${newLast}`;
    const newPan   = makePAN(TOTAL + t);
    const ts       = new Date(new Date(prop.registeredAt).getTime() + r(t, 730, 61) * 24 * 60 * 60 * 1000).toISOString();

    history.push({
      propertyId: id,
      action:     "TRANSFERRED",
      from:       prop.owner,
      to:         newOwner,
      timestamp:  ts,
      note:       `Transferred from ${prop.owner} to ${newOwner}`,
    });

    properties[id] = { ...prop, owner: newOwner, pan: newPan };
    properties[id].hash = computeHash(properties[id]);
  }

  // Only keep 300 most recent history entries to save localStorage space
  // (full audit log would be 10k+ entries = too large)
  const recentHistory = history
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 300);

  return { properties, history: recentHistory, transferRequests };
}