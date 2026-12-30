/* ============================================================
   ISTOS MEDICAL PRIVATE LIMITED
   QUALITY MANAGEMENT SYSTEM (QMS)

   FILE: customer-list.js

   PURPOSE:
   Customer / Hospital Master for Service Visit Form

   FEATURES:
   - Searchable customer dropdown
   - Alphabetical sorting
   - Duplicate removal
   - Manual customer entry allowed
   - Compatible with service-form.html
============================================================ */

"use strict";


/* ============================================================
   1. CUSTOMER MASTER LIST
============================================================ */

const ISTOS_CUSTOMERS = [

    "A B SHETTY MEMORIAL INSTITUTE OF DENTAL SCIENCES",
    "ACCURA HEALTH CARE AND DIAGNOSTIC PRIVATE LIMITED",
    "ARKA LAB SERVICES PRIVATE LIMITED",
    "Aditya Birla Health Services Private Limited",
    "Advanced Centre for Treatment, Research and Education in Cancer (ACTREC)",
    "Agilus Diagnostics",
    "Akash Institute of Medical Sciences and Research Centre",
    "Amala Institute of Medical Sciences",
    "Amrita viswavidya peetham",
    "Anand Chemiceutics Pvt Ltd",
    "Anatpath Lab",
    "Anvita Enterprises",
    "Apollo Hospital - Gurugram",
    "Apollo Hospitals Enterprise - Pune",
    "Apollo Hospitals Enterprises Limited",
    "Aster Capital",
    "Aster Capital Trivandrum",
    "Aster Hospital, Whitefield",
    "Aster Labs",
    "Aurigene Oncology Limited",

    "BCM Kokilaben Dhirubhai Ambani Hospital",
    "BIOSYS",
    "Baby Memorial Hospitals",
    "Bai Jerbai Wadia Hospital for Children",
    "Barala Hospital",
    "Barala Operation Centre",
    "Best and Banting Healthcare",
    "Bharati Hospital & Research Centre",
    "Bharati Vidyapeeth Deemed University Medical College",
    "Bijapur scientific traders",
    "Bioteknika Healthcare Pvt. Ltd.",
    "Bright Instrument Co. Limited",

    "C S ENTERPRISES",
    "CYTECARE HOSPITAL PVT. LTD.",
    "Campden Instruments",
    "Care Hospitals",
    "Crown Surgical Co.",

    "DIABETIC ASSOCIATION OF INDIA",
    "DR. SANJAY MEHTA UNIPATH SPECIALITY LABORATORY PRIVATE LIMITED",
    "DSS IMAGETECH PVT LTD",
    "Dakewe (Shenzhen) Medical Equipment Co., Ltd.",
    "Deenanath Mangeshkar Hospital & Research Center",
    "Digilab bio analytical instruments Pvt Ltd",
    "Dr. Babasaheb Ambedkar Vaidyakiya Pratishthan",
    "Dr. D.Y. Patil Dental College & Hospital",
    "Dr. D.Y. Patil Medical College",
    "Dr. Fouzia Kauser Vali",
    "Dr. KM Cherian Institute of Medical Sciences",
    "Dr. Nilofar A Saifan",
    "Dr. Purnima Lad",
    "Dr. Ram Manohar Lohia Institute of Medical Sciences (RMLIMS)",
    "Dr. Vijay Satav",
    "Dr. Viraj's Pathology Labs",
    "Dr. Vithalrao Vikhe Patil Foundation's Medical College & Hospital",
    "Dr.Vasantrao Pawar Medical College, Hospital and Research Center",

    "F.H Medical College",
    "Father Muller Hospital",

    "General Diagnostics International Pvt. Ltd,",
    "Glenmark Research Centre",

    "HCG Aastha Cancer Centre",
    "HCG Cancer Centre",
    "HCG Hospital Hebbal",
    "HCG MANAVATA CANCER CENTRE",
    "HEAD & NECK CANCER INSTITUTE OF INDIA",
    "Himalaya Wellness Company",
    "Histopia Lab - A Culture of Excellence",
    "Holy Spirit Hospital",

    "IIMSR",
    "ISTOS MEDICAL PRIVATE LIMITED",
    "Indrayani Cancer Institute & Research Center",
    "Instruments Centre",

    "Jaslok Hospital",
    "Jehangir Hospital",
    "Joshi Diagnostic (OPC) Private Limited",
    "Jupiter Hospital",

    "KRISHNA SURGICAL PATHOLOGY LLP",
    "Kasturba Medical College",
    "Kokilaben Dhirubhai Ambani Hospital & Medical Research Institute",
    "Kokilaben Dhuribhai Ambani Hospital - (KDAH Navi Mumbai)",

    "LOVR INSTITUTE OF MEDICAL SCIENCES",
    "LUPIN DIAGNOSTICS LIMITED",
    "Lakeview Healthcare",
    "Lifenity Health, Histopathlogy Dept.",
    "Lokmanya Tilak Municipal Medical College & General Hospital",

    "M.V.J Medical College & Research Hospital",
    "M/s Little Angels",
    "M/s. CanCare Trust",
    "MANGALORE INSTITUTE OF ONCOLOGY PRIVATE LIMITED",
    "MANIPAL HOSPITALS",
    "MEDGENOME LABS LIMITED",
    "METROPOLIS HEALTHCARE LIMITED",
    "MGM Medical College & Hospital",
    "MS Ramaiah Medical College",
    "Mahamana Pandit Madan Mohan Malaviya Cancer Centre",
    "Manipal Academy of Higher Education",
    "Manipal Hospital Whitefield",
    "Manipal Hospitals (Bengaluru) Private Limited",
    "Manipal School of Life Sciences, MAHE",
    "Masina Hospital",
    "Max Super Speciality Hospital Lucknow",
    "Megavision Labs Pvt Ltd",
    "Meherbai Tata Memorial Hospital",
    "Meitra Hospital",

    "NANAVATI MAX SUPER SPECIALITY HOSPITAL",
    "NEUBERG DIAGNOSTICS PRIVATE LIMITED",
    "NEXUS DIAGNOSTICS",
    "NM Medical",
    "NOBLE HOSPITALS PVT.LTD.",
    "NRNxt Distributors",
    "Namo hospital",
    "Narayana Health Hospitals",
    "National Enterprises",
    "National Institute of Mental Health & Neurosciences - NIMHANS",
    "Navi Mumbai Municipal corporation - NMMC",
    "Neuberg Anand Reference Laboratory",
    "Neuberg Diagnostics Pvt Ltd",
    "Neuberg Supratech Reference Laboratories Pvt Ltd",
    "Nexus Medical Apex",

    "P D Hinduja National Hospital & Medical Research Centre",
    "P.E.S Institute of Medical Sciences and Research",
    "PSG Institute of Medical Sciences & Research (PSGIMSR)",
    "Parikshan Surgical Pathology & Cytology Lab",
    "Phoenix Oncopathology",
    "Prakriya Hospitals",

    "RAMAIAH Memorial Hospital",
    "RELIANCE LIFE SCIENCES PRIVATE LIMITED",
    "RELIANCE LIFE SCIENCES PVT. LIMITED",
    "RST REGIONAL CANCER HOSPITAL & RESEARCH CENTRE",
    "RUBY HALL CLINIC",
    "Regional Medical Director",
    "Rotary Club of Nerul Sea Side Charitable Trust",

    "SAIFEE HOSPITAL TRUST",
    "SATRONIX",
    "SGRR Institute of Medical & Health Sciences",
    "SGRRIM&HS and Shri Mahant Indiresh Hospital",
    "SPECIALTY HISTOPATHOLOGY LLP",
    "ST JOHNS MEDICAL COLLEGE HOSPITAL",
    "SUN PHARMA ADVANCED RESEARCH COMPANY LTD",
    "SYNGENE INTERNATIONAL LIMITED",
    "Sagar Hospitals",
    "Sahyadri Hospitals Private Limited, Corporate Office",
    "Saibaba Hospital",
    "School of Biological Science",
    "School of Life Sciences",
    "SevenHills Reliance Foundation Hospital",
    "Shalinitai Meghe Hospital & Research Centre",
    "Shridevi Institute of Medical Sciences & Research Hospital",
    "Shrijee Surgical Company",
    "Sir H N Hospital Trust",
    "Sri Devaraj Urs Academy of Higher Education and Research",
    "Sri Sathya Sai Sarla Memorial Hospital",
    "Sri Shankara Cancer Hospital & Research Centre",
    "Sri Siddhartha Institute of Medical Sciences & Research Centre (SSIMRC)",
    "Symbiosis Medical College for Women",

    "TRANSCAAL ENGINEERS INDIA PRIVATE LIMITED",
    "TRANSCAAL ENGINEERS INDIA PVT LTD",
    "The Precision Scientific Co. (CBE)",
    "The Tata Cancer Care Hospital",
    "Tieten Medicity Pvt Ltd",
    "To, Dr Sudheer V | Regional Medical Director",
    "Triesta Sciences (A Division of HCG)",

    "United Medical Centre",

    "VARADVINAYAK ENTERPRISES",
    "Vivekanand Medical Foundation & Research Centre's",
    "Vydehi Institute of Medical Sciences & Research Centre",

    "WATERS (INDIA) PRIVATE LIMITED",

    "Zydus cancer hospital"

];


/* ============================================================
   2. CLEAN AND SORT CUSTOMER LIST
============================================================ */

function getCustomerList() {

    const cleanedCustomers = ISTOS_CUSTOMERS
        .map(customer => customer.trim())
        .filter(customer => customer.length > 0);

    // Remove duplicates, ignoring capitalization

    const uniqueCustomers = new Map();

    cleanedCustomers.forEach(customer => {

        const key = customer.toLowerCase();

        if (!uniqueCustomers.has(key)) {
            uniqueCustomers.set(key, customer);
        }

    });

    // Sort alphabetically

    return [...uniqueCustomers.values()].sort(
        (a, b) => a.localeCompare(b, "en", {
            sensitivity: "base"
        })
    );

}


/* ============================================================
   3. INITIALIZE CUSTOMER DROPDOWN
============================================================ */

export function initCustomerList() {

    const hospitalInput =
        document.getElementById("hospitalName");

    const customerOptions =
        document.getElementById("customerOptions");

    if (!hospitalInput) {

        console.error(
            "ISTOS QMS: Hospital Name input not found."
        );

        return;

    }

    if (!customerOptions) {

        console.error(
            "ISTOS QMS: Customer datalist not found."
        );

        return;

    }

    // Clear existing dropdown options

    customerOptions.replaceChildren();

    // Get cleaned customer list

    const customers = getCustomerList();

    // Populate datalist

    customers.forEach(customer => {

        const option = document.createElement("option");

        option.value = customer;

        customerOptions.appendChild(option);

    });

    // Connect customer dropdown

    hospitalInput.setAttribute(
        "list",
        "customerOptions"
    );

    hospitalInput.setAttribute(
        "autocomplete",
        "off"
    );

    hospitalInput.setAttribute(
        "placeholder",
        "Search or select hospital / customer..."
    );

    console.log(
        `ISTOS QMS: ${customers.length} customers loaded successfully.`
    );

}


/* ============================================================
   4. OPTIONAL CUSTOMER VALIDATION
============================================================ */

export function isExistingCustomer(customerName) {

    if (!customerName) return false;

    const searchName = customerName
        .trim()
        .toLowerCase();

    return getCustomerList().some(customer =>
        customer.toLowerCase() === searchName
    );

}


/* ============================================================
   5. EXPORT CUSTOMER MASTER
============================================================ */

export {
    ISTOS_CUSTOMERS,
    getCustomerList
};
