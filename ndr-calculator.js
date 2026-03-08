// ============================================================
// PRE-LOADED ACCOUNT DATA — from real scraping
// ============================================================
const ACCOUNTS = [
  {"name":"American Academy of Orthopaedic Surgeons","abbrev":"AAOS","aliases":["AAOS","orthopaedic","orthopedic","orthopedics"],"vendor":"MedGeo Ventures","vendorClass":"medgeo","board":null,"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":186,"indeedEmployers":152,"boardEmployers":0,"missingEmployers":152,"missingJobs":186,"gapRevenue":74400,"capture50":37200,"topMissing":[{"name":"Christus Health","jobs":6},{"name":"Shriners Children's","jobs":5},{"name":"SSM Health","jobs":4},{"name":"University of Colorado","jobs":3},{"name":"Texas Orthopedics, a division of OrthoLonestar","jobs":3},{"name":"HCA Florida JFK Hospital","jobs":3},{"name":"HCA Florida Ocala Hospital","jobs":3},{"name":"Doctors Hospital of Augusta","jobs":3},{"name":"MountainView Hospital","jobs":3},{"name":"Emory Healthcare","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Academy of Physical Medicine and Rehabilitation","abbrev":"AAPMR","aliases":["AAPMR","physiatry","physical medicine","rehabilitation","PM&R"],"vendor":"MedGeo Ventures","vendorClass":"medgeo","board":null,"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":200,"indeedEmployers":167,"boardEmployers":0,"missingEmployers":167,"missingJobs":200,"gapRevenue":80000,"capture50":40000,"topMissing":[{"name":"NYU Langone Health","jobs":5},{"name":"Concentra","jobs":3},{"name":"Home Health Care, Inc.","jobs":3},{"name":"Hackensack Meridian Health","jobs":2},{"name":"Mount Sinai","jobs":2},{"name":"US Veterans Health Administration","jobs":2},{"name":"Brooks Rehabilitation","jobs":2},{"name":"Mayo Clinic","jobs":2},{"name":"Virginia Commonwealth University","jobs":2},{"name":"Phoebe Health","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Academy of Physician Associates","abbrev":"AAPA","aliases":["AAPA","physician associates","physician assistants","PA"],"vendor":"Unknown","vendorClass":"custom","board":null,"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":232,"indeedEmployers":190,"boardEmployers":0,"missingEmployers":190,"missingJobs":232,"gapRevenue":92800,"capture50":46400,"topMissing":[{"name":"Baylor Scott & White Health","jobs":5},{"name":"Ennoble Care","jobs":5},{"name":"Christus Health","jobs":5},{"name":"Altea Healthcare","jobs":4},{"name":"Monarch - Company","jobs":4},{"name":"Smak Health Ent.","jobs":3},{"name":"Northwell Health","jobs":3},{"name":"Ascension","jobs":3},{"name":"Mount Sinai Health System","jobs":3},{"name":"ETS Pediatric","jobs":3}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Association of Airport Executives","abbrev":"AAAE","aliases":["AAAE","airport executives","airports","aviation"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":74,"backfill":0,"total":74},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":242,"indeedEmployers":169,"boardEmployers":44,"missingEmployers":125,"missingJobs":168,"gapRevenue":67200,"capture50":33600,"topMissing":[{"name":"Aimbridge Hospitality","jobs":6},{"name":"American Airlines","jobs":5},{"name":"Hilton","jobs":5},{"name":"United Airlines","jobs":5},{"name":"Areas USA, Inc","jobs":5},{"name":"HMSHost by Avolta","jobs":5},{"name":"Aircraft Service International Inc.","jobs":4},{"name":"United Ground Express","jobs":4},{"name":"Piedmont Airlines, Inc.","jobs":4},{"name":"CLEAR","jobs":4}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Association of Nurse Practitioners","abbrev":"AANP","aliases":["AANP","nurse practitioners"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":2726,"backfill":314,"total":3040},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":225,"indeedEmployers":203,"boardEmployers":1636,"missingEmployers":0,"missingJobs":0,"gapRevenue":0,"capture50":0,"topMissing":[{"name":"Altea Healthcare","jobs":6},{"name":"Christus Health","jobs":5},{"name":"Ennoble Care","jobs":3},{"name":"Impact Health Pc","jobs":3},{"name":"The General Hospital Corporation","jobs":2},{"name":"Medical Solutions","jobs":2},{"name":"MOUNTAIN PARK HEALTH CENTER","jobs":2},{"name":"Anpex Health","jobs":2},{"name":"Marathon Health","jobs":2},{"name":"The IMA Group","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Association of Orthodontists","abbrev":"AAO","aliases":["AAO","orthodontists","orthodontics"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":189,"backfill":0,"total":189},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":162,"indeedEmployers":135,"boardEmployers":113,"missingEmployers":22,"missingJobs":0,"gapRevenue":0,"capture50":0,"topMissing":[{"name":"PDS Health","jobs":8},{"name":"Smile Doctors","jobs":4},{"name":"Virginia Family Dentistry","jobs":3},{"name":"Rodeo Dental & Orthodontics","jobs":3},{"name":"Western Dental & Orthodontics","jobs":3},{"name":"Premier Care Dental Management","jobs":2},{"name":"Gladwell Orthodontics","jobs":2},{"name":"REEVES DDS AND LA VALLEY DDS A DENTAL CORPORATION","jobs":2},{"name":"Benevis","jobs":2},{"name":"Confidential","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American College of Cardiology","abbrev":"ACC","aliases":["ACC","cardiology"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":0,"backfill":88,"total":88},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":180,"indeedEmployers":122,"boardEmployers":0,"missingEmployers":122,"missingJobs":180,"gapRevenue":72000,"capture50":36000,"topMissing":[{"name":"Houston Methodist Willowbrook Hospital","jobs":15},{"name":"Houston Methodist West Hospital","jobs":5},{"name":"HCA Houston Healthcare Medical Center","jobs":4},{"name":"HCA Florida North Florida Hospital","jobs":3},{"name":"Ascension","jobs":3},{"name":"Austin Regional Clinic","jobs":3},{"name":"Tufts Physician Organization","jobs":3},{"name":"Mission Hospital","jobs":3},{"name":"US Veterans Health Administration","jobs":3},{"name":"SSM Health","jobs":3}]},"dataQuality":"full","owner":"Brandon Schmidt","note":"100% backfill \u2014 zero organic revenue. Strong pitch target."},
  {"name":"American College of Emergency Physicians","abbrev":"ACEP","aliases":["ACEP","emergency physicians","emergency medicine","ER doctors"],"vendor":"Madgex","vendorClass":"madgex","board":{"organic":64,"subscription":24,"total":88,"note":"1 subscription employer: EMrecruits(24). 45 employers, 3 pages"},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":197,"indeedEmployers":106,"boardEmployers":38,"missingEmployers":68,"missingJobs":133,"gapRevenue":53200,"capture50":26600,"topMissing":[{"name":"Methodist Hospital","jobs":16},{"name":"HCA Florida Osceola Hospital","jobs":9},{"name":"Corpus Christi Medical Center","jobs":6},{"name":"Banner Health","jobs":6},{"name":"St. David's Medical Center","jobs":6},{"name":"HCA Florida Trinity Hospital","jobs":6},{"name":"St. David's North Austin Medical Center","jobs":5},{"name":"Centerpoint Medical Center","jobs":5},{"name":"Northwestern Medicine","jobs":5},{"name":"One Medical","jobs":4}]},"dataQuality":"full","owner":"Sharon Porter"},
  {"name":"American College of Obstetricians and Gynecologists","abbrev":"ACOG","aliases":["ACOG","OB/GYN","obstetrics","gynecology","obstetricians"],"vendor":"healthecareers","vendorClass":"healthecareers","board":{"organic":2166,"backfill":0,"total":2166},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":384,"indeedEmployers":285,"boardEmployers":1300,"missingEmployers":0,"missingJobs":0,"gapRevenue":0,"capture50":0,"topMissing":[{"name":"LifeStance Health","jobs":17},{"name":"Nationwide Children's Hospital","jobs":9},{"name":"One Medical","jobs":6},{"name":"St. Jude Children's Research Hospital","jobs":5},{"name":"Mount Sinai Health System","jobs":4},{"name":"Banner Health","jobs":4},{"name":"Tufts Physician Organization","jobs":4},{"name":"The Brigham and Women's Hospital, Inc.","jobs":4},{"name":"Axia Women's Health","jobs":4},{"name":"Altea Healthcare","jobs":3}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American College of Physicians","abbrev":"ACP","aliases":["ACP","physicians","internal medicine"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":299,"backfill":0,"total":299},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":154,"indeedEmployers":129,"boardEmployers":179,"missingEmployers":0,"missingJobs":0,"gapRevenue":0,"capture50":0,"topMissing":[{"name":"Marathon Health","jobs":7},{"name":"Baylor College of Medicine","jobs":5},{"name":"One Medical","jobs":3},{"name":"KC CARE Health Center","jobs":2},{"name":"Memorial Health University Medical Center","jobs":2},{"name":"77 consultants","jobs":2},{"name":"Atlas Search LLC","jobs":2},{"name":"Lifespark Group LLC","jobs":2},{"name":"University of Cincinnati","jobs":2},{"name":"Studio In A School","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American College of Radiology","abbrev":"ACR","aliases":["ACR","radiology","diagnostic imaging"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":0,"backfill":0,"total":0},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":306,"indeedEmployers":210,"boardEmployers":0,"missingEmployers":210,"missingJobs":306,"gapRevenue":122400,"capture50":61200,"topMissing":[{"name":"Soliant","jobs":18},{"name":"Christus Health","jobs":8},{"name":"Talented Medical Solutions","jobs":7},{"name":"Tufts Physician Organization","jobs":5},{"name":"SSM Health","jobs":5},{"name":"Sentara Health","jobs":4},{"name":"Banner Health","jobs":4},{"name":"Baylor Scott & White Health","jobs":4},{"name":"Purdue University","jobs":4},{"name":"US Veterans Health Administration","jobs":3}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American College of Rheumatology","abbrev":"ACR_Rheum","aliases":["ACR_Rheum","rheumatology","ACR Rheumatology"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":0,"backfill":0,"total":0},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":250,"indeedEmployers":170,"boardEmployers":0,"missingEmployers":170,"missingJobs":250,"gapRevenue":100000,"capture50":50000,"topMissing":[{"name":"BI Pharmaceuticals, Inc.","jobs":14},{"name":"Baylor Scott & White Health","jobs":10},{"name":"Johnson & Johnson","jobs":7},{"name":"Baylor College of Medicine","jobs":5},{"name":"Hackensack Meridian Health","jobs":5},{"name":"Hospital for Special Surgery","jobs":5},{"name":"SKIN AND CANCER INSTITUTE","jobs":4},{"name":"Ascension","jobs":4},{"name":"Houston Methodist Academic Institute","jobs":4},{"name":"77 consultants","jobs":3}]},"dataQuality":"full","owner":"Sharon Porter"},
  {"name":"American College of Veterinary Internal Medicine","abbrev":"ACVIM","aliases":["ACVIM","veterinary internal medicine"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":546,"backfill":0,"total":546},"pricing":{"avg":400,"source":"jobs.acvim.org"},"tam":{"indeedJobs":1069,"indeedEmployers":542,"boardEmployers":21,"missingEmployers":527,"missingJobs":731,"gapRevenue":292400,"capture50":146200,"topMissing":[{"name":"BluePearl Vet, LLC","jobs":24},{"name":"Rarebreed Veterinary Partners","jobs":22},{"name":"VCA Animal Hospitals","jobs":15},{"name":"PetVet Care Centers","jobs":15},{"name":"MedVet","jobs":13},{"name":"VSC","jobs":8},{"name":"Veterinary Emergency Group (VEG)","jobs":6},{"name":"Veritas Veterinary Partners","jobs":5},{"name":"CareVet Health","jobs":4},{"name":"Veterinary Surgery Specialists","jobs":4}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Dental Association","abbrev":"ADA","aliases":["ADA","dental","dentists","dentistry"],"vendor":"Madgex","vendorClass":"madgex","board":{"organic":52,"subscription":1024,"total":1076,"note":"7 subscription employers: Dr. Robert A Foster Jr.(520), Columbia Healthcare(259), ProSmile(87), Heritage Health(71), Help A Child Smile(37), Amazing Smiles(29), Avis Kelly(21)"},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":291,"indeedEmployers":241,"boardEmployers":31,"missingEmployers":210,"missingJobs":239,"gapRevenue":95600,"capture50":47800,"topMissing":[{"name":"Confidential","jobs":9},{"name":"Coast Dental","jobs":5},{"name":"Dental Care Alliance","jobs":4},{"name":"PepperPointe Partnerships","jobs":4},{"name":"Specialty1 Partners","jobs":4},{"name":"Desort","jobs":4},{"name":"Premier Care Dental Management","jobs":3},{"name":"Virginia Family Dentistry","jobs":3},{"name":"American Dental Companies","jobs":3},{"name":"Coast Dental Of Georgia Pc","jobs":3}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Educational Research Association","abbrev":"AERA","aliases":["AERA","educational research","education research"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":408,"backfill":381,"total":789},"pricing":{"avg":300,"source":"estimated"},"tam":{"indeedJobs":264,"indeedEmployers":162,"boardEmployers":245,"missingEmployers":0,"missingJobs":0,"gapRevenue":0,"capture50":0,"topMissing":[{"name":"St. Jude Children's Research Hospital","jobs":18},{"name":"ACCEL Schools","jobs":14},{"name":"US Veterans Health Administration","jobs":11},{"name":"The Brigham and Women's Hospital, Inc.","jobs":7},{"name":"Harris Health System","jobs":6},{"name":"Vertex Pharmaceuticals","jobs":6},{"name":"The General Hospital Corporation","jobs":4},{"name":"Houston Methodist Academic Institute","jobs":4},{"name":"North Shore Medical Center, Inc.","jobs":4},{"name":"University of California San Francisco","jobs":4}]},"dataQuality":"full","owner":"Sharon Porter"},
  {"name":"American Geophysical Union","abbrev":"AGU","aliases":["AGU","geophysical","earth science","geoscience"],"vendor":"Madgex","vendorClass":"madgex","board":{"organic":42,"backfill":0,"total":42,"note":"34 employers, 4 pages"},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":201,"indeedEmployers":143,"boardEmployers":25,"missingEmployers":118,"missingJobs":159,"gapRevenue":63600,"capture50":31800,"topMissing":[{"name":"Terracon Consultants, Inc.","jobs":9},{"name":"WSP","jobs":5},{"name":"Verdantas","jobs":5},{"name":"Kinross Gold Corporation","jobs":4},{"name":"Barrick Gold Corporation","jobs":4},{"name":"AECOM","jobs":4},{"name":"West Virginia University","jobs":3},{"name":"Universal Engineering Sciences","jobs":3},{"name":"Schlumberger","jobs":3},{"name":"Rangefront Mining Services","jobs":3}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Health Lawyers Association","abbrev":"AHLA","aliases":["AHLA","health lawyers","health law"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":15,"backfill":70,"total":85},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":287,"indeedEmployers":235,"boardEmployers":9,"missingEmployers":226,"missingJobs":272,"gapRevenue":108800,"capture50":54400,"topMissing":[{"name":"Lewis Brisbois","jobs":7},{"name":"Kelley Kronenberg","jobs":7},{"name":"Axiom Law","jobs":6},{"name":"Marshall Dennehey","jobs":5},{"name":"OFFICE OF THE ATTORNEY GENERAL","jobs":4},{"name":"Amazon.com Services LLC","jobs":4},{"name":"HCA Healthcare","jobs":3},{"name":"State of New York - Attorney General, Office of the","jobs":3},{"name":"Simply Biotech","jobs":2},{"name":"Dartmouth Hitchcock Medical Center","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Institute of Architects","abbrev":"AIA","aliases":["AIA","architects","architecture"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":102,"backfill":0,"total":102},"pricing":{"avg":350,"member":305,"nonmember":480,"source":"careercenter.aia.org"},"tam":{"indeedJobs":683,"indeedEmployers":522,"boardEmployers":55,"missingEmployers":467,"missingJobs":620,"gapRevenue":217000,"capture50":108500,"topMissing":[{"name":"HDR","jobs":12},{"name":"Dewberry","jobs":11},{"name":"Infosys","jobs":10},{"name":"Gensler","jobs":10},{"name":"Stantec","jobs":8},{"name":"Omada Rail Systems","jobs":7},{"name":"10design","jobs":6},{"name":"Colliers Engineering & Design","jobs":4},{"name":"WSP","jobs":4},{"name":"Parsons","jobs":4}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Institute of Physics","abbrev":"AIP","aliases":["AIP","physics"],"vendor":"Madgex","vendorClass":"madgex","board":{"organic":50,"backfill":0,"total":50,"note":"38 employers, 5 pages"},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":266,"indeedEmployers":174,"boardEmployers":30,"missingEmployers":144,"missingJobs":216,"gapRevenue":86400,"capture50":43200,"topMissing":[{"name":"Los Alamos National Laboratory","jobs":10},{"name":"Oak Ridge National Laboratory","jobs":8},{"name":"Sandia National Laboratories","jobs":7},{"name":"Lawrence Livermore National Laboratory","jobs":5},{"name":"Argonne National Laboratory","jobs":5},{"name":"Quantinuum","jobs":5},{"name":"Google","jobs":5},{"name":"General Motors","jobs":5},{"name":"University of North Carolina at Chapel Hill","jobs":4},{"name":"SLAC National Accelerator Laboratory","jobs":4}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Marketing Association","abbrev":"AMA","aliases":["AMA","marketing association"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":56,"backfill":12,"total":68},"pricing":{"avg":350,"source":"estimated"},"tam":{"indeedJobs":149,"indeedEmployers":124,"boardEmployers":34,"missingEmployers":90,"missingJobs":93,"gapRevenue":32550,"capture50":16275,"topMissing":[{"name":"Amazon.com Services LLC","jobs":10},{"name":"Amazon Web Services, Inc.","jobs":8},{"name":"Allergan Aesthetics","jobs":2},{"name":"Best Buy","jobs":2},{"name":"Ivy Living","jobs":2},{"name":"Distinctive Living","jobs":2},{"name":"MOREgroup","jobs":2},{"name":"Cella","jobs":2},{"name":"Salesforce","jobs":2},{"name":"Advanced Micro Devices, Inc","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Mathematical Society","abbrev":"AMS","aliases":["AMS","mathematics","math","MathJobs"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":22,"backfill":0,"total":22,"note":"MathJobs.org - academic institution listings only"},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":143,"indeedEmployers":130,"boardEmployers":13,"missingEmployers":117,"missingJobs":121,"gapRevenue":48400,"capture50":24200,"topMissing":[{"name":"Vanguard College Prep","jobs":4},{"name":"JPMorganChase","jobs":2},{"name":"YO IT CONSULTING","jobs":2},{"name":"University of North Carolina at Chapel Hill","jobs":2},{"name":"Collin County Community College","jobs":2},{"name":"Concorde Education","jobs":2},{"name":"UNC Charlotte","jobs":2},{"name":"Mathnasium (ID: 6603001)","jobs":2},{"name":"Planting Seeds Academic Solutions","jobs":2},{"name":"The Hill School","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Nurses Association","abbrev":"ANA","aliases":["ANA","nurses","nursing association"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":3533,"backfill":7851,"total":11384},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":224,"indeedEmployers":92,"boardEmployers":2120,"missingEmployers":0,"missingJobs":0,"gapRevenue":0,"capture50":0,"topMissing":[{"name":"SSM Health","jobs":101},{"name":"Acadia Healthcare","jobs":15},{"name":"Maxim Healthcare Services","jobs":11},{"name":"Monarch - Company","jobs":2},{"name":"Winston Resources","jobs":2},{"name":"Legacy Home Care","jobs":2},{"name":"QPCS","jobs":2},{"name":"Optum","jobs":2},{"name":"Trinity Health","jobs":2},{"name":"Wesley Medical Center","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Optometric Association","abbrev":"AOA","aliases":["AOA","optometric","optometry","eye care"],"vendor":"Madgex","vendorClass":"madgex","board":{"organic":129,"backfill":0,"total":129,"note":"108 employers, 11 pages"},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":213,"indeedEmployers":160,"boardEmployers":77,"missingEmployers":83,"missingJobs":84,"gapRevenue":33600,"capture50":16800,"topMissing":[{"name":"Warby Parker","jobs":11},{"name":"LensCrafters","jobs":10},{"name":"VSP Global","jobs":5},{"name":"Target Optical","jobs":5},{"name":"Vision Source","jobs":4},{"name":"VSP Ventures Optometric Solutions LLC","jobs":4},{"name":"Katzen Eye Group","jobs":3},{"name":"University of North Carolina at Pembroke","jobs":3},{"name":"University of Houston","jobs":3},{"name":"National Vision","jobs":2}]},"dataQuality":"full","owner":"Sharon Porter"},
  {"name":"American Pharmacists Association","abbrev":"APhA","aliases":["APhA","pharmacists"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":0,"backfill":0,"total":0,"note":"Migrated from YM Careers to healthshifts.ai (new platform, minimal listings)"},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":263,"indeedEmployers":205,"boardEmployers":0,"missingEmployers":205,"missingJobs":263,"gapRevenue":105200,"capture50":52600,"topMissing":[{"name":"SSM Health","jobs":8},{"name":"RPh on the Go","jobs":6},{"name":"Cardinal Health","jobs":5},{"name":"Vinani Inc. DBA Raisso","jobs":3},{"name":"University of Kentucky","jobs":3},{"name":"CVS Health","jobs":3},{"name":"Adventist Health","jobs":3},{"name":"Meijer","jobs":2},{"name":"Balbonis Drug Store","jobs":2},{"name":"Madonna Rehabilitation Hospital","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt","note":"Recently migrated away from YM Careers to healthshifts.ai"},
  {"name":"American Physical Therapy Association","abbrev":"APTA","aliases":["APTA","physical therapy","physiotherapy"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":1541,"backfill":0,"total":1541},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":247,"indeedEmployers":216,"boardEmployers":925,"missingEmployers":0,"missingJobs":0,"gapRevenue":0,"capture50":0,"topMissing":[{"name":"Eden Senior Care","jobs":4},{"name":"Advocate Aurora Health","jobs":3},{"name":"Healthpro Heritage, LLC","jobs":3},{"name":"Home Health Care, Inc.","jobs":3},{"name":"Concierge Home Care","jobs":2},{"name":"IJN HEALTH SYSTEMS - HOME HEALTH","jobs":2},{"name":"Trinity Health","jobs":2},{"name":"Human Touch Health Care","jobs":2},{"name":"McLeod Health","jobs":2},{"name":"Centra Healthcare Solutions","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Psychiatric Association","abbrev":"APA","aliases":["APA","psychiatry","psychiatric","psychiatrists"],"vendor":"unknown","vendorClass":"custom","board":{"organic":699,"subscription":826,"total":1525,"note":"16 subs: LifeStance(293), Headway(64), LocumTenens(60), LocumJobsOnline(53), LocumJobsNetwork(51), Talkiatry(41), FCS(40), AMN(38), Jackson(30), Weatherby(27), Army(24), CompHealth(23), Barton(22), MaineHealth(20), CommonSpirit(20), Mindpath(20)"},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":312,"indeedEmployers":238,"boardEmployers":419,"missingEmployers":0,"missingJobs":0,"gapRevenue":0,"capture50":0,"topMissing":[{"name":"LifeStance Health","jobs":20},{"name":"US Veterans Health Administration","jobs":7},{"name":"Cleveland Clinic","jobs":6},{"name":"California Correctional Healthcare Services","jobs":4},{"name":"Lyra Health Inc","jobs":4},{"name":"State of Georgia - Behavioral Health and Developmental Disabilities, Georgia Department of - DBHDD","jobs":4},{"name":"Voyage Health","jobs":4},{"name":"Monarch - Company","jobs":3},{"name":"Tufts Physician Organization","jobs":3},{"name":"77 consultants","jobs":3}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Society of Civil Engineers","abbrev":"ASCE","aliases":["ASCE","civil engineers","civil engineering"],"vendor":"Madgex","vendorClass":"madgex","board":{"organic":70,"backfill":0,"total":70,"note":"65 employers, 4 pages"},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":209,"indeedEmployers":160,"boardEmployers":42,"missingEmployers":118,"missingJobs":139,"gapRevenue":55600,"capture50":27800,"topMissing":[{"name":"Actalent","jobs":13},{"name":"Amazon Data Services, Inc.","jobs":6},{"name":"BHI","jobs":3},{"name":"ECS Ltd","jobs":3},{"name":"Peterson Consulting","jobs":3},{"name":"M. A. Mortenson Company","jobs":3},{"name":"Ethos Civil","jobs":2},{"name":"Design Hire, LLC","jobs":2},{"name":"RK&K","jobs":2},{"name":"ilocatum","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Society of Clinical Oncology","abbrev":"ASCO","aliases":["ASCO","clinical oncology","oncology"],"vendor":"Madgex","vendorClass":"madgex","board":{"organic":16,"backfill":0,"total":16,"note":"5 employers (782 registered), 5 pages"},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":170,"indeedEmployers":115,"boardEmployers":10,"missingEmployers":105,"missingJobs":154,"gapRevenue":61600,"capture50":30800,"topMissing":[{"name":"TriStar Centennial Medical Center","jobs":9},{"name":"Hackensack Meridian Health","jobs":8},{"name":"Mount Sinai Health System","jobs":6},{"name":"Tufts Physician Organization","jobs":6},{"name":"Agape Hospice, a Three Oaks Hospice Company","jobs":4},{"name":"Superior Hospice","jobs":4},{"name":"US Veterans Health Administration","jobs":4},{"name":"HCA Florida West Hospital","jobs":3},{"name":"Baylor College of Medicine","jobs":3},{"name":"American Oncology Network, Inc.","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Society of Mechanical Engineers","abbrev":"ASME","aliases":["ASME","mechanical engineers","mechanical engineering"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":745,"backfill":4658,"total":5403},"pricing":{"avg":350,"source":"estimated"},"tam":{"indeedJobs":261,"indeedEmployers":194,"boardEmployers":447,"missingEmployers":0,"missingJobs":0,"gapRevenue":0,"capture50":0,"topMissing":[{"name":"Amazon Data Services, Inc.","jobs":12},{"name":"CBRE","jobs":12},{"name":"Amazon.com Services LLC","jobs":10},{"name":"Care Lync","jobs":7},{"name":"Raytheon","jobs":5},{"name":"Rivian","jobs":4},{"name":"Tesla","jobs":3},{"name":"Chugach Government Solutions","jobs":3},{"name":"Northrop Grumman","jobs":3},{"name":"Cummins Inc.","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Society of Nephrology","abbrev":"ASN","aliases":["ASN","nephrology","kidney"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":451,"backfill":72,"total":523},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":186,"indeedEmployers":138,"boardEmployers":271,"missingEmployers":0,"missingJobs":0,"gapRevenue":0,"capture50":0,"topMissing":[{"name":"Panoramic Health","jobs":12},{"name":"DAVITA","jobs":10},{"name":"Fresenius Medical Care","jobs":7},{"name":"US Veterans Health Administration","jobs":5},{"name":"Mayo Clinic","jobs":4},{"name":"Travere Therapeutics","jobs":3},{"name":"Hackensack Meridian Health","jobs":2},{"name":"Northwell Health","jobs":2},{"name":"Henrico Doctors' Hospital","jobs":2},{"name":"The Brigham and Women's Hospital, Inc.","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"American Veterinary Medical Association","abbrev":"AVMA","aliases":["AVMA","veterinary","veterinarian","vet"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":2260,"subscription":205,"total":2465,"note":"5 subs: Vetcor(63), VCA(56), MEDVET(39), Mission Pet Health(26), Suveto(21)"},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":163,"indeedEmployers":77,"boardEmployers":1356,"missingEmployers":0,"missingJobs":0,"gapRevenue":0,"capture50":0,"topMissing":[{"name":"Desort","jobs":75},{"name":"VCA Animal Hospitals","jobs":3},{"name":"MedVet","jobs":3},{"name":"PetVet Care Centers","jobs":3},{"name":"BluePearl Vet, LLC","jobs":2},{"name":"St. Jude Children's Research Hospital","jobs":2},{"name":"Colorado State University","jobs":2},{"name":"Elanco","jobs":2},{"name":"Lovet Pet Health Care","jobs":2},{"name":"Veterinary Emergency Group (VEG)","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"Association for Computing Machinery","abbrev":"ACM","aliases":["ACM","computing","computer science"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":0,"backfill":360,"total":360},"pricing":{"avg":350,"source":"estimated"},"tam":{"indeedJobs":169,"indeedEmployers":134,"boardEmployers":0,"missingEmployers":134,"missingJobs":169,"gapRevenue":59150,"capture50":29575,"topMissing":[{"name":"Booz Allen","jobs":7},{"name":"INFORMATION TECHNOLOGY STRATEGIES INC","jobs":5},{"name":"Boeing","jobs":5},{"name":"BOEING","jobs":4},{"name":"Amentum","jobs":3},{"name":"Brooksource","jobs":3},{"name":"Google","jobs":3},{"name":"Vertex Pharmaceuticals","jobs":3},{"name":"General Dynamics Information Technology","jobs":2},{"name":"Intuit","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt","note":"100% backfill \u2014 zero organic revenue. Strong pitch target."},
  {"name":"Association for Talent Development","abbrev":"ATD","aliases":["ATD","talent development","training development","ASTD"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":10,"backfill":142,"total":152},"pricing":{"avg":300,"source":"estimated"},"tam":{"indeedJobs":145,"indeedEmployers":134,"boardEmployers":6,"missingEmployers":128,"missingJobs":135,"gapRevenue":40500,"capture50":20250,"topMissing":[{"name":"Amazon.com Services LLC","jobs":5},{"name":"Killeen ISD","jobs":3},{"name":"Victaulic","jobs":2},{"name":"Amplify Education Inc.","jobs":2},{"name":"Bristol-Myers Squibb","jobs":2},{"name":"AlphaBEST Education","jobs":2},{"name":"Sherwin-Williams","jobs":2},{"name":"Nouria Energy Services, Inc.","jobs":1},{"name":"Building Blocks Learning Center","jobs":1},{"name":"Imprints Cares","jobs":1}]},"dataQuality":"full","owner":"Brandon Schmidt","note":"93% backfill \u2014 nearly zero organic revenue."},
  {"name":"Association of American Medical Colleges","abbrev":"AAMC","aliases":["AAMC","medical colleges","medical schools"],"vendor":"Custom platform","vendorClass":"custom","board":{"organic":258,"subscription":291,"total":549,"note":"4 subs: UVA Medical School(204), UT Austin Dell(41), RWJ Barnabas(26), Northwell(20)"},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":369,"indeedEmployers":201,"boardEmployers":155,"missingEmployers":46,"missingJobs":111,"gapRevenue":44400,"capture50":22200,"topMissing":[{"name":"Houston Methodist Hospital","jobs":20},{"name":"Houston Methodist Academic Institute","jobs":16},{"name":"University of South Florida","jobs":8},{"name":"Banner Health","jobs":8},{"name":"Truman State University","jobs":7},{"name":"University of North Carolina at Chapel Hill","jobs":6},{"name":"University of Cincinnati","jobs":6},{"name":"St. Jude Children's Research Hospital","jobs":6},{"name":"The Ohio State University Wexner Medical Center","jobs":5},{"name":"University of Kansas Medical Center","jobs":5}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"Association of periOperative Registered Nurses","abbrev":"AORN","aliases":["AORN","perioperative","operating room nurses","OR nurses"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":214,"backfill":475,"total":689},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":277,"indeedEmployers":194,"boardEmployers":128,"missingEmployers":66,"missingJobs":63,"gapRevenue":25200,"capture50":12600,"topMissing":[{"name":"Houston Methodist Hospital","jobs":11},{"name":"Houston Methodist The Woodlands Hospital","jobs":6},{"name":"SSM Health","jobs":5},{"name":"Northern Light Health","jobs":4},{"name":"Business Integra INC","jobs":4},{"name":"Indiana University Health","jobs":4},{"name":"Banner Health","jobs":4},{"name":"White Glove Placement New York","jobs":4},{"name":"American Traveler","jobs":4},{"name":"GSK Solutions Inc","jobs":3}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"College of American Pathologists","abbrev":"CAP","aliases":["CAP","pathologists","pathology"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":154,"backfill":0,"total":154},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":354,"indeedEmployers":272,"boardEmployers":92,"missingEmployers":180,"missingJobs":200,"gapRevenue":80000,"capture50":40000,"topMissing":[{"name":"SSM Health","jobs":12},{"name":"St. Jude Children's Research Hospital","jobs":9},{"name":"Cleveland Clinic","jobs":6},{"name":"HCA Healthcare","jobs":6},{"name":"Essentia Health","jobs":5},{"name":"Therapy 2000","jobs":4},{"name":"HCA Healthcare Laboratory Services","jobs":4},{"name":"Liberty Resources","jobs":3},{"name":"NavitasPartners","jobs":3},{"name":"Sibley Memorial Hospital","jobs":3}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"Council for Advancement and Support of Education","abbrev":"CASE","aliases":["CASE","advancement","education fundraising"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":182,"backfill":6,"total":188},"pricing":{"avg":300,"source":"estimated"},"tam":{"indeedJobs":337,"indeedEmployers":281,"boardEmployers":109,"missingEmployers":172,"missingJobs":155,"gapRevenue":46500,"capture50":23250,"topMissing":[{"name":"Wake Forest University","jobs":5},{"name":"Florida State University","jobs":4},{"name":"Dartmouth College","jobs":4},{"name":"Marywood University","jobs":3},{"name":"Providence","jobs":3},{"name":"University of California, Irvine","jobs":3},{"name":"Worcester Polytechnic Institute","jobs":3},{"name":"Villanova University","jobs":3},{"name":"Students For Life Of America Inc","jobs":3},{"name":"Hofstra University","jobs":3}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"Florida Bar Association","abbrev":"Florida Bar","aliases":["Florida Bar","FL Bar"],"vendor":"None / WordPress (internal only)","vendorClass":"custom","board":{"organic":256,"subscription":0,"total":256,"note":"All per-posting. Top: Kubicki Draper(19)"},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":122,"indeedEmployers":95,"boardEmployers":154,"missingEmployers":0,"missingJobs":0,"gapRevenue":0,"capture50":0,"topMissing":[{"name":"Lewis Brisbois","jobs":6},{"name":"THE LAW OFFICES OF KANNER AND PINTALUGA PA","jobs":5},{"name":"Confidential","jobs":4},{"name":"AppleOne","jobs":3},{"name":"Aligned Talent Acquisition","jobs":2},{"name":"Kelley Kronenberg","jobs":2},{"name":"VIda Nova Talent Partners","jobs":2},{"name":"Greenberg Traurig","jobs":2},{"name":"Arthrex","jobs":2},{"name":"State of Florida- Justice Administrative Commission","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"HIMSS","abbrev":"HIMSS","aliases":["HIMSS","health information","health IT","healthcare IT"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":37,"backfill":82,"total":119},"pricing":{"avg":350,"source":"estimated"},"tam":{"indeedJobs":147,"indeedEmployers":116,"boardEmployers":22,"missingEmployers":94,"missingJobs":110,"gapRevenue":38500,"capture50":19250,"topMissing":[{"name":"Mount Sinai","jobs":13},{"name":"HCA Healthcare","jobs":4},{"name":"US Veterans Health Administration","jobs":4},{"name":"ProMedica Charles and Virginia Hickman Hospital","jobs":3},{"name":"St. Jude Children's Research Hospital","jobs":3},{"name":"California Correctional Healthcare Services","jobs":2},{"name":"New York Blood Center Inc","jobs":2},{"name":"Work from Home","jobs":2},{"name":"Oracle","jobs":2},{"name":"The University of Pittsburgh","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"Institute of Transportation Engineers","abbrev":"ITE","aliases":["ITE","transportation engineers","traffic engineering"],"vendor":"Naylor / Boxwood","vendorClass":"naylor","board":{"organic":54,"backfill":0,"total":54},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":113,"indeedEmployers":77,"boardEmployers":32,"missingEmployers":45,"missingJobs":59,"gapRevenue":23600,"capture50":11800,"topMissing":[{"name":"LIVIC Civil","jobs":9},{"name":"French & Parrello","jobs":4},{"name":"WSP","jobs":4},{"name":"State of North Carolina - Department of Transportation","jobs":3},{"name":"RK&K","jobs":3},{"name":"The Charles Stark Draper Laboratory, Inc.","jobs":3},{"name":"Civil Science","jobs":3},{"name":"AECOM","jobs":2},{"name":"Texas Department of Transportation","jobs":2},{"name":"HNTB Corporation","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"International Association of Chiefs of Police","abbrev":"IACP","aliases":["IACP","chiefs of police","law enforcement","police"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":630,"backfill":23,"total":653},"pricing":{"avg":350,"source":"estimated"},"tam":{"indeedJobs":278,"indeedEmployers":241,"boardEmployers":378,"missingEmployers":0,"missingJobs":0,"gapRevenue":0,"capture50":0,"topMissing":[{"name":"Allied Universal","jobs":6},{"name":"American University","jobs":3},{"name":"California State Personnel Board","jobs":3},{"name":"City of Richmond, Texas","jobs":2},{"name":"Pima County","jobs":2},{"name":"County of Colusa","jobs":2},{"name":"County of El Paso, TX","jobs":2},{"name":"California Eastern Probation Office","jobs":2},{"name":"City of Brooklyn Park","jobs":2},{"name":"City of Idaho Falls, ID","jobs":2}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"Medical Group Management Association","abbrev":"MGMA","aliases":["MGMA","medical group management","group practice"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":31,"backfill":0,"total":31,"note":"27 employers, 4 pages"},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":367,"indeedEmployers":307,"boardEmployers":19,"missingEmployers":288,"missingJobs":336,"gapRevenue":134400,"capture50":67200,"topMissing":[{"name":"Kaiser Permanente","jobs":6},{"name":"Acadia Healthcare","jobs":5},{"name":"Optum","jobs":4},{"name":"SSM Health","jobs":4},{"name":"Providence Health and Services","jobs":4},{"name":"NYC Health + Hospitals","jobs":3},{"name":"Houston Methodist Baytown Hospital","jobs":3},{"name":"Concentra","jobs":3},{"name":"Baylor Scott & White Health","jobs":3},{"name":"Houston Methodist Hospital","jobs":3}]},"dataQuality":"full","owner":"Danielle Mahoney"},
  {"name":"National Medical Association","abbrev":"NMA","aliases":["NMA","national medical"],"vendor":"Naylor / Boxwood","vendorClass":"naylor","board":{"organic":500,"backfill":12156,"total":12656,"note":"estimated organic from 228 employers"},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":245,"indeedEmployers":186,"boardEmployers":300,"missingEmployers":0,"missingJobs":0,"gapRevenue":0,"capture50":0,"topMissing":[{"name":"LifeStance Health","jobs":14},{"name":"Nationwide Children's Hospital","jobs":9},{"name":"Mount Sinai Health System","jobs":4},{"name":"Marathon Health","jobs":4},{"name":"Christus Health","jobs":4},{"name":"Concentra","jobs":4},{"name":"Monarch - Company","jobs":4},{"name":"Altea Healthcare","jobs":3},{"name":"Baylor College of Medicine","jobs":3},{"name":"St. Jude Children's Research Hospital","jobs":3}]},"dataQuality":"full","owner":"Sharon Porter"},
  {"name":"Society for Neuroscience","abbrev":"SFN","aliases":["SFN","neuroscience","brain science"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":3,"backfill":0,"total":3,"note":"117 employers registered, only 3 with active jobs (browser-confirmed)"},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":277,"indeedEmployers":137,"boardEmployers":2,"missingEmployers":135,"missingJobs":274,"gapRevenue":109600,"capture50":54800,"topMissing":[{"name":"TriStar Centennial Medical Center","jobs":13},{"name":"St. Jude Children's Research Hospital","jobs":11},{"name":"St. Mark's Hospital","jobs":11},{"name":"AbbVie","jobs":10},{"name":"HCA HealthONE Swedish","jobs":10},{"name":"Methodist Hospital","jobs":10},{"name":"TriStar Skyline Medical Center","jobs":8},{"name":"HCA Florida North Florida Hospital","jobs":7},{"name":"University of Minnesota","jobs":6},{"name":"Medical City Fort Worth","jobs":6}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"Society of Breast Imaging","abbrev":"SBI","aliases":["SBI","breast imaging","mammography"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":561,"backfill":65,"total":626},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":278,"indeedEmployers":204,"boardEmployers":337,"missingEmployers":0,"missingJobs":0,"gapRevenue":0,"capture50":0,"topMissing":[{"name":"LifeStance Health","jobs":13},{"name":"Solis Mammography","jobs":8},{"name":"Curative","jobs":7},{"name":"St. Jude Children's Research Hospital","jobs":6},{"name":"California Correctional Healthcare Services","jobs":4},{"name":"Mount Sinai Health System","jobs":4},{"name":"Monarch - Company","jobs":4},{"name":"Nationwide Children's Hospital","jobs":4},{"name":"Atlas Search LLC","jobs":3},{"name":"Hackensack Meridian Health","jobs":3}]},"dataQuality":"full","owner":"Brandon Schmidt"},
  {"name":"Society of Surgical Oncology","abbrev":"SSO","aliases":["SSO","surgical oncology"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":182,"backfill":196,"total":378},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":267,"indeedEmployers":189,"boardEmployers":109,"missingEmployers":80,"missingJobs":85,"gapRevenue":34000,"capture50":17000,"topMissing":[{"name":"TriStar Centennial Medical Center","jobs":10},{"name":"LifeStance Health","jobs":9},{"name":"Mount Sinai Health System","jobs":8},{"name":"Northern Light Health","jobs":7},{"name":"SSM Health","jobs":5},{"name":"Marathon Health","jobs":5},{"name":"HCA Florida North Florida Hospital","jobs":4},{"name":"St. David's Medical Center","jobs":4},{"name":"Monarch - Company","jobs":4},{"name":"Ascension","jobs":3}]},"dataQuality":"full","owner":"Sharon Porter"},
  {"name":"The Endocrine Society","abbrev":"TES","aliases":["TES","Endocrine Society","endocrinology","EndoCareers"],"vendor":"healthecareers","vendorClass":"healthecareers","board":{"organic":266,"backfill":0,"total":266},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":215,"indeedEmployers":185,"boardEmployers":160,"missingEmployers":25,"missingJobs":0,"gapRevenue":0,"capture50":0,"topMissing":[{"name":"Amgen","jobs":5},{"name":"Hackensack Meridian Health","jobs":4},{"name":"Ascension","jobs":3},{"name":"Artesia General Hospital","jobs":3},{"name":"Allara Health","jobs":2},{"name":"The University of Iowa","jobs":2},{"name":"Johns Hopkins All Children's Hospital","jobs":2},{"name":"Perlman Clinic","jobs":2},{"name":"The Ohio State University Wexner Medical Center","jobs":2},{"name":"Endocrinology and Diabetes Clinic","jobs":2}]},"dataQuality":"full","owner":"Sharon Porter"},
  {"name":"Veterinary Emergency and Critical Care Society","abbrev":"VECCS","aliases":["VECCS","veterinary emergency","vet emergency","critical care vet"],"vendor":"Unknown","vendorClass":"custom","board":{"organic":402,"subscription":834,"total":1236,"note":"6 subs: BluePearl(420), Thrive(166), PetVet(123), VCA(56), MedVet(39), Fetch(30)"},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":283,"indeedEmployers":162,"boardEmployers":241,"missingEmployers":0,"missingJobs":0,"gapRevenue":0,"capture50":0,"topMissing":[{"name":"Desort","jobs":23},{"name":"Veterinary Emergency Group (VEG)","jobs":22},{"name":"Ethos Veterinary Health","jobs":18},{"name":"MedVet","jobs":12},{"name":"BluePearl Vet, LLC","jobs":10},{"name":"Triangle Veterinary Referral Hospital","jobs":6},{"name":"Petco","jobs":6},{"name":"VCA Animal Hospitals","jobs":5},{"name":"PetVet Care Centers","jobs":5},{"name":"Sunbit","jobs":4}]},"dataQuality":"full","owner":"Sharon Porter"},
  {"name":"Washington State Bar Association","abbrev":"WSBA","aliases":["WSBA","washington bar","washington state bar"],"vendor":"YM Careers / Community Brands","vendorClass":"ym","board":{"organic":146,"backfill":30,"total":176},"pricing":{"avg":400,"source":"estimated"},"tam":{"indeedJobs":151,"indeedEmployers":100,"boardEmployers":88,"missingEmployers":12,"missingJobs":5,"gapRevenue":2000,"capture50":1000,"topMissing":[{"name":"Amazon.com Services LLC","jobs":18},{"name":"Clifftop Law","jobs":7},{"name":"State of Washington Attorney General's Office","jobs":5},{"name":"Seyfarth Shaw LLP","jobs":5},{"name":"State of Washington","jobs":4},{"name":"Meta","jobs":3},{"name":"Deloitte","jobs":3},{"name":"City of Seattle","jobs":3},{"name":"Microsoft","jobs":3},{"name":"Perkins Coie","jobs":3}]},"dataQuality":"full","owner":"Brandon Schmidt"}
];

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
    dq.innerHTML = '<div class="data-quality">✅ <strong>Real data</strong> — employer counts and revenue based on actual job market analysis for your specialty.</div>';
  } else if (acct.dataQuality === 'board') {
    dq.innerHTML = '<div class="data-quality">✅ <strong>Board data verified</strong> — we\'ve analyzed your current career center listings. Market TAM analysis available on request.</div>';
  } else {
    dq.innerHTML = '<div class="data-quality estimate">📊 <strong>Estimated</strong> — based on similar associations in your sector. Request a full analysis for exact numbers.</div>';
  }

  if (acct.tam) {
    // Full TAM data available
    document.getElementById('heroGapEmployers').textContent = acct.tam.missingEmployers.toLocaleString();
    document.getElementById('heroSub').textContent = `out of ${acct.tam.indeedEmployers.toLocaleString()} total employers actively hiring in your space`;
    document.getElementById('statTotalEmployers').textContent = acct.tam.indeedEmployers.toLocaleString();
    document.getElementById('statOnBoard').textContent = acct.tam.boardEmployers.toLocaleString();
    document.getElementById('statMissing').textContent = acct.tam.missingEmployers.toLocaleString();
    document.getElementById('heroGapRevenue').textContent = fmt(acct.tam.gapRevenue);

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
