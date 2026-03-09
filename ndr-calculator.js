// ============================================================
// PRE-LOADED ACCOUNT DATA — from real scraping
// ============================================================
const ACCOUNTS = [{"name":"American College of Emergency Physicians","abbrev":"ACEP","aliases":["ACEP","emergency physicians","emergency medicine","ER doctors"],"vendor":"Madgex","vendorClass":"madgex","board":{"organic":64,"subscription":24,"total":88},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":106,"indeedEmployers":81,"boardEmployers":45,"matchedEmployers":1,"missingEmployers":80,"missingJobs":105,"gapRevenue":42000,"capture50":21000,"topMissing":[{"name":"Aura Health","jobs":3},{"name":"Health Here","jobs":3},{"name":"Proforma Health","jobs":3},{"name":"DayToDay Health","jobs":3},{"name":"US Navy","jobs":3},{"name":"DataAnnotation","jobs":3},{"name":"Vetted Solutions","jobs":3},{"name":"Asante","jobs":3},{"name":"RH-Relias Healthcare","jobs":3},{"name":"Plan A Health","jobs":2}],"matchMethod":"employer_name_matching","period":"monthly"},"dataQuality":"full","owner":"Sharon Porter"},{"name":"American College of Veterinary Internal Medicine","abbrev":"ACVIM","aliases":["ACVIM","veterinary internal medicine"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":546,"backfill":0,"total":546},"pricing":{"avg":400,"source":"jobs.acvim.org"},"tam":{"indeedJobs":112,"indeedEmployers":98,"boardEmployers":12,"matchedEmployers":3,"missingEmployers":95,"missingJobs":107,"gapRevenue":42800,"capture50":21400,"topMissing":[{"name":"PetVet Care Centers","jobs":3},{"name":"MedVet","jobs":3},{"name":"Innovetive Petcare","jobs":2},{"name":"Sugar Land Veterinary Specialists &amp; Emergency Care","jobs":2},{"name":"Fetch Specialty &amp; Emergency Veterinary Centers","jobs":2},{"name":"University of Pennsylvania","jobs":2},{"name":"DataAnnotation","jobs":2},{"name":"Cleveland Clinic","jobs":2},{"name":"Duly Health and Care","jobs":2},{"name":"DayToDay Health","jobs":2}],"matchMethod":"employer_name_matching","period":"monthly"},"dataQuality":"full","owner":"Brandon Schmidt"},{"name":"American Dental Association","abbrev":"ADA","aliases":["ADA","dental","dentists","dentistry"],"vendor":"Madgex","vendorClass":"madgex","board":{"organic":52,"subscription":1024,"total":1076},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":93,"indeedEmployers":72,"boardEmployers":48,"matchedEmployers":5,"missingEmployers":67,"missingJobs":86,"gapRevenue":34400,"capture50":17200,"topMissing":[{"name":"The Smilist","jobs":5},{"name":"Independence Dental Services","jobs":3},{"name":"Enable Dental","jobs":3},{"name":"DOCS Health","jobs":3},{"name":"Dentrust Optimized Care Solutions","jobs":3},{"name":"PDS Health","jobs":3},{"name":"Comprehensive Mobile Care","jobs":2},{"name":"MINT dentistry","jobs":2},{"name":"Sage Dental","jobs":2},{"name":"Heartland Dental","jobs":2}],"matchMethod":"employer_name_matching","period":"monthly"},"dataQuality":"full","owner":"Brandon Schmidt"},{"name":"American Geophysical Union","abbrev":"AGU","aliases":["AGU","geophysical","earth science","geoscience"],"vendor":"Madgex","vendorClass":"madgex","board":{"organic":42,"backfill":0,"total":42},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":145,"indeedEmployers":120,"boardEmployers":34,"matchedEmployers":1,"missingEmployers":119,"missingJobs":144,"gapRevenue":57600,"capture50":28800,"topMissing":[{"name":"Lensa","jobs":3},{"name":"ExxonMobil","jobs":2},{"name":"Haley &amp; Aldrich","jobs":2},{"name":"Jacobs","jobs":2},{"name":"Terracon","jobs":2},{"name":"Woodard &amp; Curran","jobs":2},{"name":"Weaver Consultants Group","jobs":2},{"name":"Nevada Gold Mines","jobs":2},{"name":"GHD","jobs":2},{"name":"ERO Resources Corporation","jobs":2}],"matchMethod":"employer_name_matching","period":"monthly"},"dataQuality":"full","owner":"Brandon Schmidt"},{"name":"American Institute of Architects","abbrev":"AIA","aliases":["AIA","architects","architecture"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":102,"backfill":0,"total":102},"pricing":{"avg":350,"member":305,"nonmember":480,"source":"careercenter.aia.org"},"tam":{"indeedJobs":113,"indeedEmployers":91,"boardEmployers":131,"matchedEmployers":14,"missingEmployers":77,"missingJobs":97,"gapRevenue":33950,"capture50":16975,"topMissing":[{"name":"Archinect","jobs":4},{"name":"Jacobs","jobs":4},{"name":"Crate and Barrel","jobs":3},{"name":"Perkins&amp;Will","jobs":3},{"name":"Bespoke Careers","jobs":3},{"name":"ZGF Architects","jobs":2},{"name":"CRB","jobs":2},{"name":"Arquitectonica","jobs":2},{"name":"SpaceX","jobs":2},{"name":"Rapt Studio","jobs":2}],"matchMethod":"employer_name_matching","period":"monthly"},"dataQuality":"full","owner":"Brandon Schmidt"},{"name":"American Institute of Physics","abbrev":"AIP","aliases":["AIP","physics"],"vendor":"Madgex","vendorClass":"madgex","board":{"organic":50,"backfill":0,"total":50},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":66,"indeedEmployers":55,"boardEmployers":38,"matchedEmployers":3,"missingEmployers":52,"missingJobs":63,"gapRevenue":25200,"capture50":12600,"topMissing":[{"name":"Crossing Hurdles","jobs":3},{"name":"DataAnnotation","jobs":3},{"name":"American University","jobs":2},{"name":"Mercor","jobs":2},{"name":"Penn State University","jobs":2},{"name":"AOSense, Inc","jobs":2},{"name":"Thea Energy","jobs":2},{"name":"State University of New York at Plattsburgh","jobs":2},{"name":"Florida Gulf Coast University","jobs":2},{"name":"Quantinuum","jobs":1}],"matchMethod":"employer_name_matching","period":"monthly"},"dataQuality":"full","owner":"Brandon Schmidt"},{"name":"American Optometric Association","abbrev":"AOA","aliases":["AOA","optometric","optometry","eye care"],"vendor":"Madgex","vendorClass":"madgex","board":{"organic":129,"backfill":0,"total":129},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":62,"indeedEmployers":58,"boardEmployers":108,"matchedEmployers":5,"missingEmployers":53,"missingJobs":56,"gapRevenue":22400,"capture50":11200,"topMissing":[{"name":"Shopko Optical","jobs":2},{"name":"Visionworks of America","jobs":2},{"name":"Now Optics","jobs":2},{"name":"VSP Ventures","jobs":1},{"name":"SVS Vision","jobs":1},{"name":"National Eye Care, Inc.","jobs":1},{"name":"Brandon Eyes Inc","jobs":1},{"name":"ReFocus Eye Health","jobs":1},{"name":"Eyeglass World","jobs":1},{"name":"Eyetastic Services\u00ae","jobs":1}],"matchMethod":"employer_name_matching","period":"monthly"},"dataQuality":"full","owner":"Sharon Porter"},{"name":"American Psychiatric Association","abbrev":"APA","aliases":["APA","psychiatry","psychiatric","psychiatrists"],"vendor":"unknown","vendorClass":"custom","board":{"organic":699,"subscription":826,"total":1525},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":89,"indeedEmployers":86,"boardEmployers":16,"matchedEmployers":2,"missingEmployers":84,"missingJobs":87,"gapRevenue":34800,"capture50":17400,"topMissing":[{"name":"Understood Care","jobs":2},{"name":"ConsciousAbraxas","jobs":2},{"name":"Blossom","jobs":2},{"name":"Journey Clinical","jobs":1},{"name":"Brave Health","jobs":1},{"name":"Boston Neurobehavioral Associates","jobs":1},{"name":"GlobalPoint","jobs":1},{"name":"County of Los Angeles","jobs":1},{"name":"South County Mental Health Center","jobs":1},{"name":"New York State Office of Mental Health","jobs":1}],"matchMethod":"employer_name_matching","period":"monthly"},"dataQuality":"full","owner":"Brandon Schmidt"},{"name":"American Society of Civil Engineers","abbrev":"ASCE","aliases":["ASCE","civil engineers","civil engineering"],"vendor":"Madgex","vendorClass":"madgex","board":{"organic":70,"backfill":0,"total":70},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":129,"indeedEmployers":101,"boardEmployers":65,"matchedEmployers":1,"missingEmployers":100,"missingJobs":127,"gapRevenue":50800,"capture50":25400,"topMissing":[{"name":"Career Collective","jobs":4},{"name":"TYG","jobs":4},{"name":"Commonwealth of Pennsylvania","jobs":3},{"name":"Basin Engineering &amp; Surveying","jobs":3},{"name":"Genuine Search Group","jobs":3},{"name":"R.E.Y. Engineers, Inc.","jobs":2},{"name":"KPFF Consulting Engineers","jobs":2},{"name":"MacKay Sposito","jobs":2},{"name":"Atwell, LLC","jobs":2},{"name":"NV5","jobs":2}],"matchMethod":"employer_name_matching","period":"monthly"},"dataQuality":"full","owner":"Brandon Schmidt"},{"name":"American Society of Clinical Oncology","abbrev":"ASCO","aliases":["ASCO","clinical oncology","oncology"],"vendor":"Madgex","vendorClass":"madgex","board":{"organic":16,"backfill":0,"total":16},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":132,"indeedEmployers":103,"boardEmployers":5,"matchedEmployers":0,"missingEmployers":103,"missingJobs":132,"gapRevenue":52800,"capture50":26400,"topMissing":[{"name":"OneOncology","jobs":4},{"name":"CARIN Alliance","jobs":3},{"name":"Mount Sinai Medical Center","jobs":3},{"name":"Cherry Hill Free Clinic","jobs":3},{"name":"Greenberg &amp; Larraby, Inc.","jobs":3},{"name":"Mayo Clinic","jobs":3},{"name":"Cancer Center of South Florida","jobs":3},{"name":"Ansible Government Solutions","jobs":3},{"name":"Mid-Atlantic Permanente Medical Group | Kaiser Permanente","jobs":3},{"name":"Rendr","jobs":3}],"matchMethod":"employer_name_matching","period":"monthly"},"dataQuality":"full","owner":"Brandon Schmidt"},{"name":"American Veterinary Medical Association","abbrev":"AVMA","aliases":["AVMA","veterinary","veterinarian","vet"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":2260,"subscription":205,"total":2465},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":69,"indeedEmployers":56,"boardEmployers":5,"matchedEmployers":5,"missingEmployers":51,"missingJobs":63,"gapRevenue":25200,"capture50":12600,"topMissing":[{"name":"VEG ER for Pets","jobs":4},{"name":"CareVet","jobs":3},{"name":"PetVet Care Centers","jobs":3},{"name":"GoodVets","jobs":2},{"name":"Ladgov Corporation","jobs":2},{"name":"Affinity Veterinary Center of Malvern","jobs":2},{"name":"Novaris Search","jobs":2},{"name":"Alliance Animal Health","jobs":2},{"name":"Atlas Consultancy Group","jobs":1},{"name":"PriorityPet Urgent Care","jobs":1}],"matchMethod":"employer_name_matching","period":"monthly"},"dataQuality":"full","owner":"Brandon Schmidt"},{"name":"Association of American Medical Colleges","abbrev":"AAMC","aliases":["AAMC","medical colleges","medical schools"],"vendor":"Custom platform","vendorClass":"custom","board":{"organic":258,"subscription":291,"total":549},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":148,"indeedEmployers":139,"boardEmployers":4,"matchedEmployers":0,"missingEmployers":139,"missingJobs":148,"gapRevenue":59200,"capture50":29600,"topMissing":[{"name":"MUSC Health","jobs":3},{"name":"University of South Carolina","jobs":3},{"name":"USC Marshall School of Business","jobs":2},{"name":"Inside Higher Ed","jobs":2},{"name":"Medical College of Wisconsin","jobs":2},{"name":"Belmont University","jobs":2},{"name":"Harvard Medical School","jobs":2},{"name":"Spring Branch ISD","jobs":1},{"name":"University of Minnesota","jobs":1},{"name":"Health eCareers","jobs":1}],"matchMethod":"employer_name_matching","period":"monthly"},"dataQuality":"full","owner":"Brandon Schmidt"},{"name":"Florida Bar Association","abbrev":"Florida Bar","aliases":["Florida Bar","FL Bar"],"vendor":"None / WordPress (internal only)","vendorClass":"custom","board":{"organic":256,"subscription":0,"total":256},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":122,"indeedEmployers":95,"boardEmployers":1,"matchedEmployers":1,"missingEmployers":94,"missingJobs":120,"gapRevenue":48000,"capture50":24000,"topMissing":[{"name":"Lewis Brisbois","jobs":6},{"name":"THE LAW OFFICES OF KANNER AND PINTALUGA PA","jobs":5},{"name":"Confidential","jobs":4},{"name":"AppleOne","jobs":3},{"name":"Aligned Talent Acquisition","jobs":2},{"name":"Kelley Kronenberg","jobs":2},{"name":"VIda Nova Talent Partners","jobs":2},{"name":"Greenberg Traurig","jobs":2},{"name":"Arthrex","jobs":2},{"name":"State of Florida- Justice Administrative Commission","jobs":2}],"matchMethod":"employer_name_matching","period":"monthly"},"dataQuality":"full","owner":"Brandon Schmidt"},{"name":"Medical Group Management Association","abbrev":"MGMA","aliases":["MGMA","medical group management","group practice"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":31,"backfill":0,"total":31},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":112,"indeedEmployers":107,"boardEmployers":27,"matchedEmployers":0,"missingEmployers":107,"missingJobs":112,"gapRevenue":44800,"capture50":22400,"topMissing":[{"name":"Shriners Children's","jobs":2},{"name":"Harmony United Psychiatric Care","jobs":2},{"name":"Talent Bridge","jobs":2},{"name":"Sono Bello","jobs":2},{"name":"AdventHealth","jobs":2},{"name":"Confidential Jobs","jobs":1},{"name":"Gila Regional Medical Center","jobs":1},{"name":"OrthoAtlanta","jobs":1},{"name":"Cardiovascular Associates of America - CVAUSA","jobs":1},{"name":"Cardiofit Medical Group","jobs":1}],"matchMethod":"employer_name_matching","period":"monthly"},"dataQuality":"full","owner":"Danielle Mahoney"},{"name":"Veterinary Emergency and Critical Care Society","abbrev":"VECCS","aliases":["VECCS","veterinary emergency","vet emergency","critical care vet"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":402,"subscription":834,"total":1236},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":58,"indeedEmployers":39,"boardEmployers":6,"matchedEmployers":7,"missingEmployers":32,"missingJobs":45,"gapRevenue":18000,"capture50":9000,"topMissing":[{"name":"Ethos Veterinary Health","jobs":4},{"name":"United Veterinary Care","jobs":4},{"name":"Sugar Land Veterinary Specialists &amp; Emergency Care","jobs":3},{"name":"VEG ER for Pets","jobs":2},{"name":"Lakefield Veterinary Group","jobs":2},{"name":"Sally Beauty","jobs":2},{"name":"Alliance Animal Health","jobs":2},{"name":"Arista Advanced Pet Care","jobs":2},{"name":"PETS Hospital","jobs":1},{"name":"Atlas Consultancy Group","jobs":1}],"matchMethod":"employer_name_matching","period":"monthly"},"dataQuality":"full","owner":"Sharon Porter"},{"name":"American Association of Airport Executives","abbrev":"AAAE","aliases":["AAAE","airport executives","airports","aviation"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":74,"backfill":0,"total":74},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":138,"indeedEmployers":131,"boardEmployers":30,"matchedEmployers":4,"missingEmployers":127,"missingJobs":117,"gapRevenue":46800,"capture50":23400,"topMissing":[{"name":"Lensa","jobs":3},{"name":"City of Junction City","jobs":2},{"name":"Skyports Drone Services","jobs":2},{"name":"American Airlines","jobs":2},{"name":"Pyka","jobs":2},{"name":"Jobgether","jobs":2},{"name":"City of Cleveland","jobs":1},{"name":"Avis Budget Group","jobs":1},{"name":"Rogers Corporation","jobs":1},{"name":"City of Safford","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"American Association of Nurse Practitioners","abbrev":"AANP","aliases":["AANP","nurse practitioners"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":2726,"backfill":314,"total":3040},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":108,"indeedEmployers":86,"boardEmployers":1090,"matchedEmployers":13,"missingEmployers":73,"missingJobs":92,"gapRevenue":36800,"capture50":18400,"topMissing":[{"name":"NPHire","jobs":5},{"name":"Vetted Solutions","jobs":4},{"name":"West Coast Wound &amp; Skin Care","jobs":3},{"name":"UCI Police Department","jobs":3},{"name":"DispatchHealth","jobs":2},{"name":"Spanish Peaks Regional Health Center and Veterans Community Living Center","jobs":2},{"name":"Modena Allergy + Asthma","jobs":2},{"name":"Advantmed","jobs":2},{"name":"You Health Medical Groups","jobs":2},{"name":"Crossing Hurdles","jobs":2}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"American Association of Orthodontists","abbrev":"AAO","aliases":["AAO","orthodontists","orthodontics"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":189,"backfill":0,"total":189},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":33,"indeedEmployers":32,"boardEmployers":76,"matchedEmployers":5,"missingEmployers":27,"missingJobs":28,"gapRevenue":11200,"capture50":5600,"topMissing":[{"name":"Specialty Dental Brands","jobs":2},{"name":"The Smilist","jobs":1},{"name":"Ann &amp; Robert H. Lurie Children's Hospital of Chicago","jobs":1},{"name":"Rising Tide Dental Partners","jobs":1},{"name":"CoreCivic","jobs":1},{"name":"Independence Dental Services","jobs":1},{"name":"Enable Dental","jobs":1},{"name":"Santa Barbara Neighborhood Clinics","jobs":1},{"name":"Star Dental Partners","jobs":1},{"name":"West Coast Dental Services","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"American College of Cardiology","abbrev":"ACC","aliases":["ACC","cardiology"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":0,"backfill":88,"total":88},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":132,"indeedEmployers":115,"boardEmployers":0,"matchedEmployers":0,"missingEmployers":115,"missingJobs":132,"gapRevenue":52800,"capture50":26400,"topMissing":[{"name":"Cardiovascular Associates of America - CVAUSA","jobs":3},{"name":"UHS","jobs":3},{"name":"Crossing Hurdles","jobs":3},{"name":"VHC Health","jobs":3},{"name":"University of Pennsylvania","jobs":2},{"name":"Heartbeat Health","jobs":2},{"name":"Rosaires Care - San Jos\u00e9","jobs":2},{"name":"American Health Care Strategies","jobs":2},{"name":"University of California, Riverside","jobs":2},{"name":"Beacon Health System","jobs":2}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt","note":"100% backfill \u2014 zero organic revenue. Strong pitch target."},{"name":"American College of Obstetricians and Gynecologists","abbrev":"ACOG","aliases":["ACOG","OB/GYN","obstetrics","gynecology","obstetricians"],"vendor":"healthecareers","vendorClass":"healthecareers","board":{"organic":2166,"backfill":0,"total":2166},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":131,"indeedEmployers":109,"boardEmployers":866,"matchedEmployers":16,"missingEmployers":93,"missingJobs":111,"gapRevenue":44400,"capture50":22200,"topMissing":[{"name":"Axia Women's Health","jobs":3},{"name":"Proforma Health","jobs":3},{"name":"University of Florida","jobs":3},{"name":"DataAnnotation","jobs":3},{"name":"Maven Clinic","jobs":2},{"name":"OHI - Ocean Health Initiatives, Inc.","jobs":2},{"name":"Health Here","jobs":2},{"name":"Tidelands Health","jobs":2},{"name":"YO IT Consulting","jobs":2},{"name":"UK HealthCare","jobs":2}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"American College of Physicians","abbrev":"ACP","aliases":["ACP","physicians","internal medicine"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":299,"backfill":0,"total":299},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":99,"indeedEmployers":82,"boardEmployers":120,"matchedEmployers":12,"missingEmployers":70,"missingJobs":84,"gapRevenue":33600,"capture50":16800,"topMissing":[{"name":"ScionHealth","jobs":3},{"name":"Preventive PLUS","jobs":2},{"name":"PetVet Care Centers","jobs":2},{"name":"Harbor Health","jobs":2},{"name":"MPF Federal, LLC","jobs":2},{"name":"The Permanente Medical Group, Inc.","jobs":2},{"name":"NYU Langone Health","jobs":2},{"name":"Rutgers University","jobs":2},{"name":"MedVet","jobs":2},{"name":"Rendr","jobs":2}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"American College of Radiology","abbrev":"ACR","aliases":["ACR","radiology","diagnostic imaging"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":0,"backfill":0,"total":0},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":109,"indeedEmployers":101,"boardEmployers":0,"matchedEmployers":0,"missingEmployers":101,"missingJobs":109,"gapRevenue":43600,"capture50":21800,"topMissing":[{"name":"MUSC Health","jobs":3},{"name":"Mercy Medical Center, Baltimore, MD","jobs":2},{"name":"All About Ultrasound","jobs":2},{"name":"ChatGPT Jobs","jobs":2},{"name":"Yale New Haven Health","jobs":2},{"name":"Trinity Health","jobs":2},{"name":"Sarasota Memorial Health Care System","jobs":2},{"name":"Valley Health","jobs":1},{"name":"Saint Agnes Medical Center","jobs":1},{"name":"Penn State Health","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"American College of Rheumatology","abbrev":"ACR_Rheum","aliases":["ACR_Rheum","rheumatology","ACR Rheumatology"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":0,"backfill":0,"total":0},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":87,"indeedEmployers":83,"boardEmployers":0,"matchedEmployers":0,"missingEmployers":83,"missingJobs":87,"gapRevenue":34800,"capture50":17400,"topMissing":[{"name":"Dane Street","jobs":2},{"name":"Vetted Solutions","jobs":2},{"name":"Mount Sinai Morningside","jobs":2},{"name":"Trinity Health","jobs":2},{"name":"University of Southern California","jobs":1},{"name":"Avel eCare","jobs":1},{"name":"Health Here","jobs":1},{"name":"Hiring Healthcare Heroes","jobs":1},{"name":"University of Washington","jobs":1},{"name":"The University of Kansas Health System","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Sharon Porter"},{"name":"American Educational Research Association","abbrev":"AERA","aliases":["AERA","educational research","education research"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":408,"backfill":381,"total":789},"pricing":{"avg":300,"source":"estimated"},"tam":{"indeedJobs":150,"indeedEmployers":145,"boardEmployers":163,"matchedEmployers":22,"missingEmployers":123,"missingJobs":128,"gapRevenue":38400,"capture50":19200,"topMissing":[{"name":"Rutgers University","jobs":2},{"name":"Mercor","jobs":2},{"name":"Helic &amp; Co.","jobs":2},{"name":"Crossing Hurdles","jobs":2},{"name":"Discord","jobs":2},{"name":"UC San Diego Academic Jobs","jobs":1},{"name":"Stride, Inc.","jobs":1},{"name":"Crossover","jobs":1},{"name":"Savvas Learning Company","jobs":1},{"name":"CHURCHILL HOUSE VIP EVENTS","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Sharon Porter"},{"name":"American Health Lawyers Association","abbrev":"AHLA","aliases":["AHLA","health lawyers","health law"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":15,"backfill":70,"total":85},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":87,"indeedEmployers":77,"boardEmployers":6,"matchedEmployers":1,"missingEmployers":76,"missingJobs":74,"gapRevenue":29600,"capture50":14800,"topMissing":[{"name":"Ripple Talent","jobs":3},{"name":"Legal.io","jobs":2},{"name":"Revolution Medicines","jobs":2},{"name":"ZEISS Group","jobs":2},{"name":"Trinity Health","jobs":2},{"name":"Biogen","jobs":2},{"name":"Ascendion","jobs":2},{"name":"Larson Maddox","jobs":2},{"name":"BCG Attorney Search","jobs":2},{"name":"Caris Life Sciences","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"American Marketing Association","abbrev":"AMA","aliases":["AMA","marketing association"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":56,"backfill":12,"total":68},"pricing":{"avg":350,"source":"estimated"},"tam":{"indeedJobs":114,"indeedEmployers":108,"boardEmployers":22,"matchedEmployers":3,"missingEmployers":105,"missingJobs":97,"gapRevenue":33950,"capture50":16975,"topMissing":[{"name":"Rowan University","jobs":2},{"name":"Inside Higher Ed","jobs":2},{"name":"Roku","jobs":2},{"name":"Meta","jobs":2},{"name":"LinkedIn","jobs":2},{"name":"State University of New York at Plattsburgh","jobs":2},{"name":"Arizona Western College","jobs":1},{"name":"George Mason University","jobs":1},{"name":"Cuyahoga Community College","jobs":1},{"name":"Cordica Medical","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"American Mathematical Society","abbrev":"AMS","aliases":["AMS","mathematics","math","MathJobs"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":22,"backfill":0,"total":22},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":72,"indeedEmployers":64,"boardEmployers":9,"matchedEmployers":1,"missingEmployers":63,"missingJobs":61,"gapRevenue":24400,"capture50":12200,"topMissing":[{"name":"Rock Valley College","jobs":2},{"name":"Punahou School","jobs":2},{"name":"Monmouth University","jobs":2},{"name":"The Stony Brook School","jobs":2},{"name":"ServingSchools","jobs":2},{"name":"Mindrift","jobs":2},{"name":"IGT","jobs":2},{"name":"DataAnnotation","jobs":2},{"name":"California State University, Monterey Bay","jobs":1},{"name":"Rowan University","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"American Nurses Association","abbrev":"ANA","aliases":["ANA","nurses","nursing association"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":3533,"backfill":7851,"total":11384},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":135,"indeedEmployers":118,"boardEmployers":1413,"matchedEmployers":18,"missingEmployers":100,"missingJobs":115,"gapRevenue":46000,"capture50":23000,"topMissing":[{"name":"AdventHealth","jobs":5},{"name":"Incredible Health","jobs":3},{"name":"Lensa","jobs":3},{"name":"Appalachian Regional Healthcare (ARH)","jobs":3},{"name":"ACG Hospice","jobs":2},{"name":"Tenet Healthcare","jobs":2},{"name":"Baptist Memorial Health Care","jobs":2},{"name":"Kaiser Permanente","jobs":2},{"name":"Ascension","jobs":2},{"name":"Emory Healthcare","jobs":2}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"American Pharmacists Association","abbrev":"APhA","aliases":["APhA","pharmacists"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":0,"backfill":0,"total":0},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":96,"indeedEmployers":84,"boardEmployers":0,"matchedEmployers":0,"missingEmployers":84,"missingJobs":96,"gapRevenue":38400,"capture50":19200,"topMissing":[{"name":"AdventHealth","jobs":3},{"name":"Costco Wholesale","jobs":2},{"name":"Lensa","jobs":2},{"name":"DataAnnotation","jobs":2},{"name":"Guidehealth","jobs":2},{"name":"SpecialtyRx, Inc","jobs":2},{"name":"Select Source International","jobs":2},{"name":"Navitus Health Solutions","jobs":2},{"name":"Amazon","jobs":2},{"name":"HealthCare Support","jobs":2}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt","note":"Recently migrated away from YM Careers to healthshifts.ai"},{"name":"American Physical Therapy Association","abbrev":"APTA","aliases":["APTA","physical therapy","physiotherapy"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":1541,"backfill":0,"total":1541},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":102,"indeedEmployers":102,"boardEmployers":616,"matchedEmployers":15,"missingEmployers":87,"missingJobs":87,"gapRevenue":34800,"capture50":17400,"topMissing":[{"name":"Jaco Rehab","jobs":1},{"name":"LifeCare","jobs":1},{"name":"Theradynamics","jobs":1},{"name":"Sport Ortho Urgent Care","jobs":1},{"name":"Cassia","jobs":1},{"name":"SkyBridge Healthcare","jobs":1},{"name":"The Siskin Group","jobs":1},{"name":"Select Physical Therapy","jobs":1},{"name":"Host Healthcare, Inc.","jobs":1},{"name":"Seven Healthcare","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"American Society of Mechanical Engineers","abbrev":"ASME","aliases":["ASME","mechanical engineers","mechanical engineering"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":745,"backfill":4658,"total":5403},"pricing":{"avg":350,"source":"estimated"},"tam":{"indeedJobs":116,"indeedEmployers":102,"boardEmployers":298,"matchedEmployers":15,"missingEmployers":87,"missingJobs":99,"gapRevenue":34650,"capture50":17325,"topMissing":[{"name":"Meta","jobs":3},{"name":"CRB","jobs":3},{"name":"Cisco","jobs":3},{"name":"Apple","jobs":3},{"name":"Westinghouse Electric Company","jobs":2},{"name":"Tesla","jobs":2},{"name":"SpaceX","jobs":2},{"name":"Tremco CPG Inc.","jobs":2},{"name":"Lumicity","jobs":2},{"name":"Ford Motor Company","jobs":2}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"American Society of Nephrology","abbrev":"ASN","aliases":["ASN","nephrology","kidney"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":451,"backfill":72,"total":523},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":93,"indeedEmployers":92,"boardEmployers":180,"matchedEmployers":14,"missingEmployers":78,"missingJobs":79,"gapRevenue":31600,"capture50":15800,"topMissing":[{"name":"Inside Higher Ed","jobs":2},{"name":"Rendr","jobs":1},{"name":"Managed Medical Review Organization, Inc.","jobs":1},{"name":"Harbor Health","jobs":1},{"name":"Capital Health Plan","jobs":1},{"name":"Dane Street","jobs":1},{"name":"Phoenix Children's","jobs":1},{"name":"Riverside Medical Clinic","jobs":1},{"name":"Proforma Health","jobs":1},{"name":"The Permanente Medical Group, Inc.","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"Association for Computing Machinery","abbrev":"ACM","aliases":["ACM","computing","computer science"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":0,"backfill":360,"total":360},"pricing":{"avg":350,"source":"estimated"},"tam":{"indeedJobs":101,"indeedEmployers":96,"boardEmployers":0,"matchedEmployers":0,"missingEmployers":96,"missingJobs":101,"gapRevenue":35350,"capture50":17675,"topMissing":[{"name":"New York Institute of Technology","jobs":2},{"name":"University of Colorado Colorado Springs","jobs":2},{"name":"American University","jobs":2},{"name":"Penn State University","jobs":2},{"name":"San Diego State University","jobs":2},{"name":"Morgan State University","jobs":1},{"name":"Florida Polytechnic University","jobs":1},{"name":"New Jersey Institute of Technology","jobs":1},{"name":"San Francisco State University","jobs":1},{"name":"Bethel University","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt","note":"100% backfill \u2014 zero organic revenue. Strong pitch target."},{"name":"Association for Talent Development","abbrev":"ATD","aliases":["ATD","talent development","training development","ASTD"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":10,"backfill":142,"total":152},"pricing":{"avg":300,"source":"estimated"},"tam":{"indeedJobs":138,"indeedEmployers":135,"boardEmployers":4,"matchedEmployers":1,"missingEmployers":134,"missingJobs":117,"gapRevenue":35100,"capture50":17550,"topMissing":[{"name":"Lensa","jobs":2},{"name":"Confidential","jobs":2},{"name":"Endeavor Health","jobs":2},{"name":"Smith's Waterproofiing, LLC","jobs":1},{"name":"Lincoln Leadership","jobs":1},{"name":"NBME","jobs":1},{"name":"Impel-Consultants","jobs":1},{"name":"The Renaissance Network, Inc.","jobs":1},{"name":"BEST Human Capital &amp; Advisory Group","jobs":1},{"name":"Reef Pass Investors LP","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt","note":"93% backfill \u2014 nearly zero organic revenue."},{"name":"Association of periOperative Registered Nurses","abbrev":"AORN","aliases":["AORN","perioperative","operating room nurses","OR nurses"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":214,"backfill":475,"total":689},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":103,"indeedEmployers":89,"boardEmployers":86,"matchedEmployers":13,"missingEmployers":76,"missingJobs":88,"gapRevenue":35200,"capture50":17600,"topMissing":[{"name":"Phoenix Children's","jobs":2},{"name":"ICFAI","jobs":2},{"name":"Corewell Health","jobs":2},{"name":"Sutter Health","jobs":2},{"name":"Froedtert Health","jobs":2},{"name":"Jefferson Health","jobs":2},{"name":"Shriners Children's","jobs":2},{"name":"Atrium Health","jobs":2},{"name":"DataAnnotation","jobs":2},{"name":"Wellstar Health System","jobs":2}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"College of American Pathologists","abbrev":"CAP","aliases":["CAP","pathologists","pathology"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":154,"backfill":0,"total":154},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":135,"indeedEmployers":104,"boardEmployers":62,"matchedEmployers":9,"missingEmployers":95,"missingJobs":115,"gapRevenue":46000,"capture50":23000,"topMissing":[{"name":"KidsCare Home Health","jobs":4},{"name":"DataAnnotation","jobs":4},{"name":"Diagnexia US","jobs":4},{"name":"Soliant","jobs":3},{"name":"Inova Fair Oaks Hospital","jobs":3},{"name":"University of Iowa","jobs":3},{"name":"The VIOS Clinic","jobs":3},{"name":"IDEXX","jobs":3},{"name":"PathGroup","jobs":2},{"name":"HCA Healthcare","jobs":2}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"Council for Advancement and Support of Education","abbrev":"CASE","aliases":["CASE","advancement","education fundraising"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":182,"backfill":6,"total":188},"pricing":{"avg":300,"source":"estimated"},"tam":{"indeedJobs":176,"indeedEmployers":162,"boardEmployers":73,"matchedEmployers":11,"missingEmployers":151,"missingJobs":150,"gapRevenue":45000,"capture50":22500,"topMissing":[{"name":"FIU Foundation","jobs":3},{"name":"Stony Brook University","jobs":2},{"name":"University of South Carolina","jobs":2},{"name":"Georgetown University","jobs":2},{"name":"University of Indianapolis","jobs":2},{"name":"Lambda Legal","jobs":2},{"name":"Harvard Central Administration (CADM) Talent Acquisition","jobs":2},{"name":"Inside Higher Ed","jobs":2},{"name":"Case Western Reserve University","jobs":2},{"name":"Cal Poly Humboldt","jobs":2}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"HIMSS","abbrev":"HIMSS","aliases":["HIMSS","health information","health IT","healthcare IT"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":37,"backfill":82,"total":119},"pricing":{"avg":350,"source":"estimated"},"tam":{"indeedJobs":116,"indeedEmployers":112,"boardEmployers":15,"matchedEmployers":2,"missingEmployers":110,"missingJobs":99,"gapRevenue":34650,"capture50":17325,"topMissing":[{"name":"U.S. Department of Veterans Affairs","jobs":2},{"name":"Jefferson Health","jobs":2},{"name":"Inside Higher Ed","jobs":2},{"name":"Avoca Search","jobs":2},{"name":"University of California, Riverside","jobs":1},{"name":"SLAS (Society for Laboratory Automation and Screening)","jobs":1},{"name":"UVA Health","jobs":1},{"name":"Indiana University","jobs":1},{"name":"AdventHealth","jobs":1},{"name":"UChicago Medicine","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"Institute of Transportation Engineers","abbrev":"ITE","aliases":["ITE","transportation engineers","traffic engineering"],"vendor":"Naylor / Boxwood","vendorClass":"naylor","board":{"organic":54,"backfill":0,"total":54},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":120,"indeedEmployers":105,"boardEmployers":22,"matchedEmployers":3,"missingEmployers":102,"missingJobs":102,"gapRevenue":40800,"capture50":20400,"topMissing":[{"name":"Basin Engineering &amp; Surveying","jobs":3},{"name":"CSG Talent","jobs":3},{"name":"S&amp;B USA Construction &amp; Fay","jobs":3},{"name":"LaBella Associates","jobs":3},{"name":"Egis in the U.S.","jobs":2},{"name":"Liberty Personnel Services, Inc.","jobs":2},{"name":"TYG","jobs":2},{"name":"KnowHireMatch","jobs":2},{"name":"GAI Consultants, Inc.","jobs":2},{"name":"BELL Construction","jobs":2}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"International Association of Chiefs of Police","abbrev":"IACP","aliases":["IACP","chiefs of police","law enforcement","police"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":630,"backfill":23,"total":653},"pricing":{"avg":350,"source":"estimated"},"tam":{"indeedJobs":138,"indeedEmployers":137,"boardEmployers":252,"matchedEmployers":21,"missingEmployers":116,"missingJobs":117,"gapRevenue":40950,"capture50":20475,"topMissing":[{"name":"National Organization of Black Law Enforcement Executives (NOBLE)","jobs":2},{"name":"City of Grandview","jobs":1},{"name":"City of Rialto","jobs":1},{"name":"City of Torrance","jobs":1},{"name":"Metropolitan Transportation Authority","jobs":1},{"name":"City of Webster Groves","jobs":1},{"name":"Bowie State University","jobs":1},{"name":"Village of Ruidoso","jobs":1},{"name":"CITY OF MADRAS","jobs":1},{"name":"Town of Merrimack","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"National Medical Association","abbrev":"NMA","aliases":["NMA","national medical"],"vendor":"Naylor / Boxwood","vendorClass":"naylor","board":{"organic":500,"backfill":12156,"total":12656,"note":"estimated organic from 228 employers"},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":124,"indeedEmployers":114,"boardEmployers":200,"matchedEmployers":17,"missingEmployers":97,"missingJobs":105,"gapRevenue":42000,"capture50":21000,"topMissing":[{"name":"Vetted Solutions","jobs":3},{"name":"Aura Health","jobs":2},{"name":"Plan A Health","jobs":2},{"name":"Temple Health \u2013 Temple University Health System","jobs":2},{"name":"Proforma Health","jobs":2},{"name":"DataAnnotation","jobs":2},{"name":"Mount Sinai Health System","jobs":2},{"name":"Incendia Partners","jobs":2},{"name":"Belle","jobs":2},{"name":"OhioHealth","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Sharon Porter"},{"name":"Society for Neuroscience","abbrev":"SFN","aliases":["SFN","neuroscience","brain science"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":3,"backfill":0,"total":3},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":90,"indeedEmployers":84,"boardEmployers":1,"matchedEmployers":0,"missingEmployers":84,"missingJobs":76,"gapRevenue":30400,"capture50":15200,"topMissing":[{"name":"Penn State University","jobs":3},{"name":"Inside Higher Ed","jobs":3},{"name":"University of Pennsylvania","jobs":2},{"name":"Mount Sinai Morningside","jobs":2},{"name":"Eon Systems PBC","jobs":1},{"name":"Prometheus Federal Services (PFS)","jobs":1},{"name":"Calico Life Sciences","jobs":1},{"name":"Joinrs","jobs":1},{"name":"Arrowhead Pharmaceuticals","jobs":1},{"name":"Precision Neuroscience","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"Society of Breast Imaging","abbrev":"SBI","aliases":["SBI","breast imaging","mammography"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":561,"backfill":65,"total":626},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":107,"indeedEmployers":98,"boardEmployers":224,"matchedEmployers":15,"missingEmployers":83,"missingJobs":91,"gapRevenue":36400,"capture50":18200,"topMissing":[{"name":"Ansible Government Solutions","jobs":3},{"name":"SimonMed","jobs":3},{"name":"Diversified Radiology","jobs":2},{"name":"All About Ultrasound","jobs":2},{"name":"Corewell Health","jobs":2},{"name":"Northwestern Medicine","jobs":2},{"name":"Sturdy Health","jobs":2},{"name":"Hospital for Special Surgery","jobs":1},{"name":"Radiology Affiliates Imaging","jobs":1},{"name":"Together Women's Health","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"Society of Surgical Oncology","abbrev":"SSO","aliases":["SSO","surgical oncology"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":182,"backfill":196,"total":378},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":108,"indeedEmployers":89,"boardEmployers":73,"matchedEmployers":11,"missingEmployers":78,"missingJobs":92,"gapRevenue":36800,"capture50":18400,"topMissing":[{"name":"Liberty Hospital","jobs":3},{"name":"AdventHealth","jobs":3},{"name":"Mayo Clinic","jobs":3},{"name":"The University of North Carolina at Chapel Hill","jobs":3},{"name":"H. LEE MOFFITT CANCER CENTER AND RESEARCH INSTITUTE, INC","jobs":2},{"name":"Mount Sinai Medical Center","jobs":2},{"name":"Inside Higher Ed","jobs":2},{"name":"Saint Alphonsus","jobs":2},{"name":"Cancer Care Northwest","jobs":2},{"name":"OneOncology","jobs":2}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Sharon Porter"},{"name":"The Endocrine Society","abbrev":"TES","aliases":["TES","Endocrine Society","endocrinology","EndoCareers"],"vendor":"healthecareers","vendorClass":"healthecareers","board":{"organic":266,"backfill":0,"total":266},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":97,"indeedEmployers":92,"boardEmployers":106,"matchedEmployers":14,"missingEmployers":78,"missingJobs":82,"gapRevenue":32800,"capture50":16400,"topMissing":[{"name":"Harbor Health","jobs":2},{"name":"The Permanente Medical Group, Inc.","jobs":2},{"name":"Cleveland Clinic","jobs":2},{"name":"Riverside Medical Clinic","jobs":2},{"name":"Emory University","jobs":2},{"name":"ScionHealth","jobs":1},{"name":"Phoenix Children's","jobs":1},{"name":"Palo Alto Foundation Medical Group","jobs":1},{"name":"Betances Health Center","jobs":1},{"name":"Health eCareers","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Sharon Porter"},{"name":"Washington State Bar Association","abbrev":"WSBA","aliases":["WSBA","washington bar","washington state bar"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":146,"backfill":30,"total":176},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":82,"indeedEmployers":70,"boardEmployers":58,"matchedEmployers":9,"missingEmployers":61,"missingJobs":70,"gapRevenue":28000,"capture50":14000,"topMissing":[{"name":"Meta","jobs":3},{"name":"DataAnnotation","jobs":3},{"name":"Epic","jobs":2},{"name":"Amazon","jobs":2},{"name":"Zoom","jobs":2},{"name":"Paramount","jobs":2},{"name":"American Rivers","jobs":2},{"name":"Apple","jobs":2},{"name":"Cooperidge Consulting Firm","jobs":2},{"name":"Temu","jobs":2}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"estimated","owner":"Brandon Schmidt"},{"name":"American Academy of Orthopaedic Surgeons","abbrev":"AAOS","aliases":["AAOS","orthopaedic","orthopedic","orthopedics"],"vendor":"MedGeo Ventures","vendorClass":"medgeo","board":null,"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":119,"indeedEmployers":94,"boardEmployers":0,"matchedEmployers":0,"missingEmployers":94,"missingJobs":119,"gapRevenue":47600,"capture50":23800,"topMissing":[{"name":"DayToDay Health","jobs":3},{"name":"DataAnnotation","jobs":3},{"name":"Healthcare Outcomes Performance Co. (HOPCo)","jobs":3},{"name":"The University of North Carolina at Chapel Hill","jobs":3},{"name":"Genesis Orthopedics &amp; Sports Medicine","jobs":3},{"name":"Rothman Orthopaedics","jobs":3},{"name":"24-MAG","jobs":2},{"name":"Czech Rehabilitation Hospital","jobs":2},{"name":"YO IT Consulting","jobs":2},{"name":"Dane Street","jobs":2}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"vendor-only","owner":"Brandon Schmidt"},{"name":"American Academy of Physical Medicine and Rehabilitation","abbrev":"AAPMR","aliases":["AAPMR","physiatry","physical medicine","rehabilitation","PM&R"],"vendor":"MedGeo Ventures","vendorClass":"medgeo","board":null,"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":107,"indeedEmployers":97,"boardEmployers":0,"matchedEmployers":0,"missingEmployers":97,"missingJobs":107,"gapRevenue":42800,"capture50":21400,"topMissing":[{"name":"Aura Health","jobs":2},{"name":"Plan A Health","jobs":2},{"name":"Proforma Health","jobs":2},{"name":"Eden Health (Home Health, Hospice, Home Care)","jobs":2},{"name":"Alpha Home Health and Hospice","jobs":2},{"name":"Mental Health Association of Rochester","jobs":2},{"name":"Optum","jobs":2},{"name":"Vohra Wound Physicians","jobs":2},{"name":"HCRC consulting","jobs":2},{"name":"Dane Street","jobs":2}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"vendor-only","owner":"Brandon Schmidt"},{"name":"American Academy of Physician Associates","abbrev":"AAPA","aliases":["AAPA","physician associates","physician assistants","PA"],"vendor":"Unknown","vendorClass":"custom","board":null,"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":95,"indeedEmployers":87,"boardEmployers":0,"matchedEmployers":0,"missingEmployers":87,"missingJobs":95,"gapRevenue":38000,"capture50":19000,"topMissing":[{"name":"Renown Health","jobs":3},{"name":"GoHealth Urgent Care","jobs":2},{"name":"Mount Sinai Health System","jobs":2},{"name":"DataAnnotation","jobs":2},{"name":"AdventHealth","jobs":2},{"name":"St. Bernards Healthcare","jobs":2},{"name":"Asante","jobs":2},{"name":"Mount Sinai Morningside","jobs":1},{"name":"UCI Police Department","jobs":1},{"name":"Baptist Health","jobs":1}],"matchMethod":"estimated","period":"monthly"},"dataQuality":"vendor-only","owner":"Brandon Schmidt"}];

// ============================================================
// FUZZY SEARCH
// ============================================================
function normalize(s) { return s.toLowerCase().replace(/[^a-z0-9]/g, ''); }

function searchAccounts(query) {
  if (!query || query.length < 2) return [];
  const q = normalize(query);
  const qLower = query.toLowerCase().trim();

  return ACCOUNTS.map(acct => {
    let score = 0;
    const nName = normalize(acct.name);
    const nAbbrev = normalize(acct.abbrev);

    // Exact abbreviation match (highest)
    if (nAbbrev === q) score = 100;
    // Abbreviation starts with query
    else if (nAbbrev.startsWith(q)) score = 90;
    // Abbreviation contains query
    else if (nAbbrev.includes(q)) score = 80;
    // Full name starts with query
    else if (nName.startsWith(q)) score = 70;
    // Full name contains query
    else if (nName.includes(q)) score = 60;
    // Check aliases
    else {
      for (const alias of acct.aliases) {
        const nAlias = normalize(alias);
        if (nAlias === q) { score = 95; break; }
        if (nAlias.startsWith(q)) { score = 85; break; }
        if (nAlias.includes(q)) { score = 65; break; }
      }
    }

    // Bonus: word boundary match
    const words = acct.name.toLowerCase().split(/\s+/);
    if (words.some(w => w.startsWith(qLower))) score = Math.max(score, 55);

    return { acct, score };
  })
  .filter(r => r.score > 0)
  .sort((a, b) => b.score - a.score)
  .slice(0, 8)
  .map(r => r.acct);
}

// ============================================================
// UI
// ============================================================
let selectedAccount = null;
let activeIdx = -1;

const searchInput = document.getElementById('searchInput');
const acDropdown = document.getElementById('acDropdown');

searchInput.addEventListener('input', () => {
  const results = searchAccounts(searchInput.value);
  activeIdx = -1;
  if (results.length === 0) {
    acDropdown.classList.remove('show');
    return;
  }
  acDropdown.innerHTML = results.map((a, i) => `
    <div class="ac-item" data-idx="${i}" onclick="selectAccount(${ACCOUNTS.indexOf(a)})">
      <div><span class="ac-name">${a.name}</span><span class="ac-abbrev">(${a.abbrev})</span></div>
      <div class="ac-meta">${a.vendor} · ${a.dataQuality === 'full' ? '📊 Full market data' : a.dataQuality === 'board' ? '📋 Board data available' : '🏢 Vendor identified'}</div>
    </div>
  `).join('');
  acDropdown.classList.add('show');
});

searchInput.addEventListener('keydown', (e) => {
  const items = acDropdown.querySelectorAll('.ac-item');
  if (e.key === 'ArrowDown') { e.preventDefault(); activeIdx = Math.min(activeIdx + 1, items.length - 1); updateActive(items); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); activeIdx = Math.max(activeIdx - 1, 0); updateActive(items); }
  else if (e.key === 'Enter' && activeIdx >= 0 && items[activeIdx]) { items[activeIdx].click(); }
  else if (e.key === 'Escape') { acDropdown.classList.remove('show'); }
});

function updateActive(items) {
  items.forEach((el, i) => el.classList.toggle('active', i === activeIdx));
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-wrap')) acDropdown.classList.remove('show');
});

function fmt(n) { return '$' + Math.round(n).toLocaleString('en-US'); }

function selectAccount(idx) {
  selectedAccount = ACCOUNTS[idx];
  acDropdown.classList.remove('show');
  searchInput.value = selectedAccount.name;
  showTeaser(selectedAccount);
}

function showTeaser(acct) {
  document.getElementById('step1').classList.add('hidden');
  document.getElementById('step2').classList.remove('hidden');
  document.getElementById('step3').classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  document.getElementById('resultOrgName').textContent = acct.name;

  // Data quality indicator
  const dq = document.getElementById('dataQuality');
  if (acct.dataQuality === 'full') {
    if (acct.tam && acct.tam.matchMethod === 'employer_name_matching') {
      dq.innerHTML = '<div class="data-quality">\u2705 <strong>Real employer matching</strong> — we matched actual employer names between your board and the broader market.</div>';
    } else {
      dq.innerHTML = '<div class="data-quality">\u2705 <strong>Market data available</strong> — employer counts and monthly revenue based on job market analysis.</div>';
    }
  } else if (acct.dataQuality === 'board') {
    dq.innerHTML = '<div class="data-quality">✅ <strong>Board data verified</strong> — we\'ve analyzed your current career center listings. Market TAM analysis available on request.</div>';
  } else {
    dq.innerHTML = '<div class="data-quality estimate">📊 <strong>Estimated</strong> — based on similar associations in your sector. Request a full analysis for exact numbers.</div>';
  }

  if (acct.tam) {
    // Full TAM data available
    document.getElementById('heroGapEmployers').textContent = acct.tam.missingEmployers.toLocaleString();
    document.getElementById('heroSub').textContent = `employers in your space not yet on your career center`;
    document.getElementById('statTotalEmployers').textContent = acct.tam.indeedEmployers.toLocaleString();
    document.getElementById('statOnBoard').textContent = acct.tam.boardEmployers.toLocaleString();
    var matchedEl = document.getElementById('statMatched');
    if (matchedEl && acct.tam.matchedEmployers !== undefined) {
      matchedEl.textContent = acct.tam.matchedEmployers.toLocaleString();
      var matchedRow = document.getElementById('matchedRow');
      if (matchedRow) matchedRow.style.display = '';
    }
    document.getElementById('statMissing').textContent = acct.tam.missingEmployers.toLocaleString();
    document.getElementById('heroGapRevenue').textContent = fmt(acct.tam.gapRevenue);
    // Show period and match method
    var revLabel = document.getElementById('revenuePeriod');
    if (revLabel) revLabel.textContent = acct.tam.period === 'monthly' ? '/month' : '';
    var matchInfo = document.getElementById('matchMethod');
    if (matchInfo) {
      matchInfo.innerHTML = acct.tam.matchMethod === 'employer_name_matching' 
        ? '<em>Based on real employer name matching</em>'
        : '<em>Estimated — board employer data pending</em>';
      matchInfo.style.display = 'block';
    }

    const totalEmp = acct.tam.indeedEmployers;
    const gapPct = Math.round((acct.tam.missingEmployers / totalEmp) * 100);
    document.getElementById('gapBar').style.width = gapPct + '%';
    document.getElementById('gapBar').textContent = gapPct + '% untapped';
  } else if (acct.board) {
    // Board-only data — estimate from organic count
    const estEmployers = Math.round(acct.board.organic * 0.6); // rough employer count from job count
    const estMarket = Math.round(estEmployers * 3.5); // typical market is 3-4x board
    const estMissing = estMarket - estEmployers;
    const estGapRev = estMissing * acct.pricing.avg * 1.5; // avg 1.5 postings/employer

    document.getElementById('heroGapEmployers').textContent = estMissing > 0 ? estMissing.toLocaleString() : '—';
    document.getElementById('heroSub').textContent = estMissing > 0
      ? `estimated employers hiring in your space not on your career center`
      : 'Request a full market analysis to see your employer gap';
    document.getElementById('statTotalEmployers').textContent = estMarket > 0 ? estMarket.toLocaleString() : '—';
    document.getElementById('statOnBoard').textContent = estEmployers > 0 ? estEmployers.toLocaleString() : '—';
    document.getElementById('statMissing').textContent = estMissing > 0 ? estMissing.toLocaleString() : '—';
    document.getElementById('heroGapRevenue').textContent = estGapRev > 0 ? fmt(estGapRev) : '—';

    if (estMarket > 0) {
      const gapPct = Math.round((estMissing / estMarket) * 100);
      document.getElementById('gapBar').style.width = gapPct + '%';
      document.getElementById('gapBar').textContent = gapPct + '% untapped';
    }
  } else {
    // Vendor-only — minimal data
    document.getElementById('heroGapEmployers').textContent = '—';
    document.getElementById('heroSub').textContent = 'Request a full market analysis to discover employers in your space';
    document.getElementById('statTotalEmployers').textContent = '—';
    document.getElementById('statOnBoard').textContent = '—';
    document.getElementById('statMissing').textContent = '—';
    document.getElementById('heroGapRevenue').textContent = '—';
    document.getElementById('gapBar').style.width = '0%';
  }

  // Fire tracking
  if (typeof fbq !== 'undefined') fbq('track', 'ViewContent', { content_name: 'NDR Calculator Top50', content_category: acct.abbrev });
  if (typeof gtag !== 'undefined') gtag('event', 'calculator_result', { event_category: 'NDR Top50', event_label: acct.abbrev });
  if (typeof lintrk !== 'undefined') lintrk('track', { conversion_id: 6837145 });

  // Initialize HubSpot form after showing results
  setTimeout(initHubSpotForm, 300);
}

// HubSpot form initialization — called after account is selected
function initHubSpotForm() {
  const container = document.getElementById('hubspotFormContainer');
  if (!container || container.dataset.loaded === 'true') return;
  container.dataset.loaded = 'true';

  // Pass association context as hidden fields
  const acct = selectedAccount;

  hbspt.forms.create({
    region: "na1",
    portalId: "20956496",
    formId: "e3e05fec-5d4b-49c5-a0cd-4d14a4baafe1",
    target: "#hubspotFormContainer",
    css: "",
    cssClass: "hs-gate-form",
    submitButtonClass: "btn-green full",
    onFormReady: function($form) {
      // Pre-fill hidden fields with association context
      if (acct) {
        const hiddenFields = {
          'association_name': acct.name,
          'association_abbrev': acct.abbrev,
          'current_vendor': acct.vendor,
          'data_quality': acct.dataQuality,
          'account_owner': acct.owner
        };
        Object.entries(hiddenFields).forEach(([field, value]) => {
          const input = $form.find(`input[name="${field}"]`);
          if (input.length) input.val(value).change();
        });
      }
    },
    onFormSubmit: function($form) {
      // Tracking events
      if (typeof fbq !== 'undefined') fbq('track', 'Lead', { content_name: 'NDR Top50 Lead', content_category: acct ? acct.abbrev : 'unknown' });
      if (typeof gtag !== 'undefined') gtag('event', 'generate_lead', { event_category: 'NDR Top50', event_label: acct ? acct.abbrev : 'unknown' });
      if (typeof lintrk !== 'undefined') lintrk('track', { conversion_id: 6837145 });
    },
    onFormSubmitted: function(form, data) {
      // Extract email from submission
      const emailField = data.submissionValues.email || '';
      console.log('HubSpot lead captured:', data.submissionValues);
      showFullResults(emailField);
    }
  });
}

// Fallback submitLead for non-HubSpot (testing/local)
function submitLead() {
  // This is only used if HubSpot form fails to load
  const email = prompt('Enter your work email to see full results:');
  if (email && email.includes('@')) {
    showFullResults(email);
  }
}

function showFullResults(email) {
  const acct = selectedAccount;
  document.getElementById('step2').classList.add('hidden');
  document.getElementById('step3').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  document.getElementById('fullOrgName').textContent = acct.name;
  document.getElementById('sentEmail').textContent = email;

  if (acct.tam) {
    const t = acct.tam;
    document.getElementById('fullTotalEmp').textContent = t.indeedEmployers.toLocaleString();
    document.getElementById('fullOnBoard').textContent = t.boardEmployers.toLocaleString();
    document.getElementById('fullMissing').textContent = t.missingEmployers.toLocaleString();
    document.getElementById('fullGapRev').textContent = fmt(t.gapRevenue);
    var fullPeriod = document.getElementById('fullRevenuePeriod');
    if (fullPeriod) fullPeriod.textContent = t.period === 'monthly' ? '/month' : '';

    const gapPct = Math.round((t.missingEmployers / t.indeedEmployers) * 100);
    document.getElementById('fullBar').style.width = gapPct + '%';
    document.getElementById('fullBar').textContent = gapPct + '% opportunity';

    // Top missing employers
    const empList = document.getElementById('empList');
    empList.innerHTML = t.topMissing.map(e => `
      <div class="emp-item"><span class="emp-name">${e.name}</span><span class="emp-jobs">${e.jobs} jobs</span></div>
    `).join('');
    document.getElementById('empMore').textContent = `+ ${t.missingEmployers - t.topMissing.length} more employers actively hiring in your space`;
    document.getElementById('empSection').classList.remove('hidden');

    // Revenue breakdown
    const avgPostingsPerEmp = (t.missingJobs / t.missingEmployers).toFixed(1);
    const baseRev = t.missingJobs * acct.pricing.avg;
    const premRev = baseRev * 0.30;
    const otherRev = baseRev * 0.15;
    const totalRev = (baseRev + premRev + otherRev) * 0.5;

    document.getElementById('bkMissingJobs').textContent = `${t.missingJobs.toLocaleString()} job postings`;
    document.getElementById('bkPrice').textContent = fmt(acct.pricing.avg);
    document.getElementById('bkBase').textContent = fmt(baseRev);
    document.getElementById('bkPremium').textContent = fmt(premRev);
    document.getElementById('bkOther').textContent = fmt(otherRev);
    document.getElementById('bkTotal').textContent = fmt(totalRev);
  } else if (acct.board) {
    const estEmployers = Math.round(acct.board.organic * 0.6);
    const estMarket = Math.round(estEmployers * 3.5);
    const estMissing = estMarket - estEmployers;
    const estMissingJobs = Math.round(estMissing * 1.5);
    const baseRev = estMissingJobs * acct.pricing.avg;
    const premRev = baseRev * 0.30;
    const otherRev = baseRev * 0.15;
    const totalRev = (baseRev + premRev + otherRev) * 0.5;

    document.getElementById('fullTotalEmp').textContent = estMarket.toLocaleString();
    document.getElementById('fullOnBoard').textContent = estEmployers.toLocaleString();
    document.getElementById('fullMissing').textContent = estMissing.toLocaleString();
    document.getElementById('fullGapRev').textContent = fmt(baseRev);

    const gapPct = estMarket > 0 ? Math.round((estMissing / estMarket) * 100) : 0;
    document.getElementById('fullBar').style.width = gapPct + '%';
    document.getElementById('fullBar').textContent = gapPct + '% opportunity';

    document.getElementById('empSection').classList.add('hidden');

    document.getElementById('bkMissingJobs').textContent = `~${estMissingJobs.toLocaleString()} estimated postings`;
    document.getElementById('bkPrice').textContent = fmt(acct.pricing.avg);
    document.getElementById('bkBase').textContent = fmt(baseRev);
    document.getElementById('bkPremium').textContent = fmt(premRev);
    document.getElementById('bkOther').textContent = fmt(otherRev);
    document.getElementById('bkTotal').textContent = fmt(totalRev);
  } else {
    document.getElementById('fullTotalEmp').textContent = '—';
    document.getElementById('fullOnBoard').textContent = '—';
    document.getElementById('fullMissing').textContent = '—';
    document.getElementById('fullGapRev').textContent = 'Analysis pending';
    document.getElementById('fullBar').style.width = '0%';
    document.getElementById('empSection').classList.add('hidden');
    document.getElementById('bkMissingJobs').textContent = '—';
    document.getElementById('bkPrice').textContent = '—';
    document.getElementById('bkBase').textContent = '—';
    document.getElementById('bkPremium').textContent = '—';
    document.getElementById('bkOther').textContent = '—';
    document.getElementById('bkTotal').textContent = 'Request full analysis';
  }
}

function resetSearch() {
  selectedAccount = null;
  searchInput.value = '';
  document.getElementById('step1').classList.remove('hidden');
  document.getElementById('step2').classList.add('hidden');
  document.getElementById('step3').classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  searchInput.focus();
}
