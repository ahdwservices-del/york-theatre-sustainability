// Evidence library data. One object per article. To add an article, copy an item, give it a new id and fill every field.
// themes: colour per theme; messages: the 'If you only read one thing' cards (ids point at items).
var EVIDENCE = {
 "updated": "December 2026",
 "themes": {
  "Anaesthetic gases": {
   "c": "--th-gas"
  },
  "TIVA & propofol": {
   "c": "--th-tiva"
  },
  "Nitrous oxide": {
   "c": "--th-n2o"
  },
  "Regional & surgical": {
   "c": "--th-reg"
  },
  "Theatre practice & waste": {
   "c": "--th-prac"
  },
  "Measuring carbon": {
   "c": "--th-meas"
  },
  "Climate, health & communication": {
   "c": "--th-comm"
  }
 },
 "messages": [
  {
   "title": "Desflurane was the biggest single lever",
   "text": "Where desflurane goes, emissions per anaesthetic fall steeply (about 80% in one large cohort). Use is falling in richer countries but rising elsewhere.",
   "ids": [
    "a12",
    "a10",
    "a01",
    "a21",
    "a02",
    "a30",
    "a49",
    "a53"
   ]
  },
  {
   "title": "TIVA and regional carry a fraction of the carbon",
   "text": "Modelling, life cycle and large observational studies agree: propofol TIVA and regional techniques have far smaller footprints than volatile anaesthesia.",
   "ids": [
    "a04",
    "a20",
    "a08",
    "a19",
    "a28",
    "a29",
    "a09"
   ]
  },
  {
   "title": "Most piped nitrous oxide never reaches a patient",
   "text": "Pipelines leak most of what is bought. Cylinders at point of use fix that, but labour analgesia raises equity and choice questions.",
   "ids": [
    "a13",
    "a31",
    "a37",
    "a11",
    "a15",
    "a22",
    "a54"
   ]
  },
  {
   "title": "If you use gas, turn the flow down",
   "text": "Once desflurane has gone, fresh gas flow and nitrous oxide are the main remaining drivers. Guidance converges on 1 L/min or less.",
   "ids": [
    "a12",
    "a02",
    "a18",
    "a33",
    "a43",
    "a49"
   ]
  },
  {
   "title": "Beyond the gases: switch off, reuse, don't open",
   "text": "Theatre ventilation, single-use kit and unnecessary tests all add up, and the fixes often save money too.",
   "ids": [
    "a24",
    "a40",
    "a23",
    "a27",
    "a41",
    "a34",
    "a26",
    "a36",
    "a56",
    "a57",
    "a58",
    "a60",
    "a50"
   ]
  }
 ],
 "items": [
  {
   "id": "a01",
   "title": "A single-centre analysis of the sustainability and acceptance of actions to reduce the carbon footprint of anaesthesia practice",
   "authors": "Bouvet L, Naaim M, Zieleskiewicz L",
   "source": "Br J Anaesth",
   "year": 2025,
   "type": "Study",
   "theme": "Anaesthetic gases",
   "design": "Single health-system follow-up of drug purchasing (66,318 general anaesthetics, 2023) plus anonymous staff survey (142 respondents)",
   "doi": "10.1016/j.bja.2025.01.027",
   "url": null,
   "headline": "Removing desflurane and piped nitrous oxide in four Lyon hospitals kept emissions low and was accepted by most staff.",
   "key_numbers": [
    {
     "value": "4.16 kg CO₂e",
     "label": "sevoflurane footprint per general anaesthetic in 2023 (17.7 kg in 2019)"
    },
    {
     "value": "79%",
     "label": "of survey respondents highly satisfied with desflurane withdrawal (112/142)"
    },
    {
     "value": "67%",
     "label": "would support TIVA as an alternative to sevoflurane (94/142)"
    }
   ],
   "key_learning": [
    "Halogenated-agent emissions per general anaesthetic fell from 71.2 kg CO₂e (2015) to 17.7 (2019) and 4.16 (2023) after education, then desflurane removal.",
    "Propofol use per general anaesthetic stayed about 0.55 g across 2015, 2019 and 2023, so the fall in volatile emissions was not offset by more propofol.",
    "Propofol figures are purchasing data and include waste, which could not be quantified separately.",
    "Only 3.5% of respondents had already moved to routine TIVA, though two-thirds supported it as a way to cut emissions.",
    "The authors link sustained change to both staff education and institutional policy such as withdrawing high-emitting agents."
   ],
   "why_it_matters": "Shows that a formulary-level decision (no desflurane, no piped nitrous oxide) can hold up over several years without clinician backlash, relevant to UK trusts that have already made similar changes.",
   "try_this": "Track sevoflurane and propofol purchased per general anaesthetic each year and share the trend with the department.",
   "caveats": "Single health system, before-and-after style with no control group; survey response rate was only 23%, so acceptance may be overstated.",
   "flags": []
  },
  {
   "id": "a02",
   "title": "Abandoning desflurane is just part of the solution to anaesthesia sustainability",
   "authors": "Ip VHY, Zieleskiewicz L, Bouvet L",
   "source": "Br J Anaesth",
   "year": 2025,
   "type": "Editorial / opinion",
   "theme": "Anaesthetic gases",
   "design": "Editorial commenting on Seibold et al. (retrospective cohort of desflurane removal)",
   "doi": "10.1016/j.bja.2025.09.001",
   "url": null,
   "headline": "Dropping desflurane matters, but low fresh gas flow, nitrous oxide removal and reusable equipment are needed alongside it.",
   "key_numbers": [
    {
     "value": "~900 tonnes",
     "label": "annual CO₂e saved after desflurane removal, almost 80% reduction (Seibold et al.)"
    },
    {
     "value": "25%",
     "label": "approximate pollution reduction from charcoal capture in intubated patients"
    },
    {
     "value": "£150",
     "label": "cost to decommission one Scottish hospital's nitrous oxide pipeline (new pipework £45,000)"
    }
   ],
   "key_learning": [
    "In the study discussed, nitrous oxide became the largest remaining CO₂e contributor once desflurane was removed, well above fresh gas flow.",
    "Lowering fresh gas flow cuts use of all volatile agents; the exception is TIVA, where flow should match minute ventilation to limit soda lime use.",
    "Charcoal capture systems seem unreliable, and recaptured agent is not licensed for clinical reuse.",
    "TIVA or regional anaesthesia is reported to cut emissions more than nine-fold compared with manually optimised sevoflurane; propofol waste and plastics are judged far smaller if used carefully.",
    "Reusable airway devices and theatre attire, and trimming pre-packed kits, are further routes to lower emissions and waste."
   ],
   "why_it_matters": "UK formularies have largely moved off desflurane, so the next gains lie in fresh gas flow, nitrous oxide pipelines and single-use items, which theatre teams can influence directly.",
   "try_this": "Audit routine fresh gas flow during maintenance and compare against a sub-1 L/min target.",
   "caveats": "Opinion piece; figures are drawn from other studies, and the nitrous oxide pipeline costs come from a single Scottish hospital.",
   "flags": []
  },
  {
   "id": "a03",
   "title": "Environmental risk assessment of propofol in wastewater: a narrative review of regulatory guidelines",
   "authors": "Waspe J, Orr T",
   "source": "Anaesthesia",
   "year": 2023,
   "type": "Review",
   "theme": "TIVA & propofol",
   "design": "Narrative review of regulatory environmental risk assessment, with worked example using manufacturer data for propofol",
   "doi": "10.1111/anae.15967",
   "url": null,
   "headline": "On the manufacturer's regulatory data, propofol in wastewater carries a low predicted aquatic risk, though waste should still be minimised.",
   "key_numbers": [
    {
     "value": "0.15 µg/L",
     "label": "predicted environmental concentration (worst-case) for propofol"
    },
    {
     "value": ">2000×",
     "label": "increase in that concentration needed before first adverse aquatic effects expected"
    },
    {
     "value": "45%",
     "label": "estimated proportion of propofol that is wasted"
    }
   ],
   "key_learning": [
    "Medicines entering the EU/UK market need an environmental risk assessment, but evidence of environmental harm does not by itself block marketing authorisation.",
    "Propofol's bioaccumulation potential is low (logKow 3.79 to 4.0, below the 4.5 threshold) and it has low affinity for sewage sludge.",
    "Propofol carries the hazard statement H410 (very toxic to aquatic life), which reflects intrinsic hazard, not risk at predicted exposure.",
    "Metabolite toxicity data are scarce, and increasing TIVA use could make the predicted concentration an underestimate.",
    "Many commonly prescribed drugs, such as diclofenac and macrolides, were ranked as greater ecotoxicological concerns than propofol in a Scottish surface water analysis."
   ],
   "why_it_matters": "Helps answer the common objection that TIVA simply moves harm from air to water, while still supporting good practice on drawing up and disposal.",
   "try_this": "Draw up propofol in right-sized syringes and dispose of residues via the pharmaceutical waste stream.",
   "caveats": "Narrative review relying largely on the manufacturer's own assessment; measured propofol wastewater data are scarce and metabolites and chronic mixtures are poorly characterised.",
   "flags": []
  },
  {
   "id": "a04",
   "title": "Carbon footprint of total intravenous anaesthesia vs. inhalational sevoflurane anaesthesia in adults: a modelling study",
   "authors": "Elson B, Steinbach I, Hillson R",
   "source": "Anaesthesia",
   "year": 2026,
   "type": "Study",
   "theme": "TIVA & propofol",
   "design": "Hybrid process-based and input-output carbon footprint model, 10 scenarios over 6 h, adult 70 kg (UK district general hospital data)",
   "doi": "10.1111/anae.70023",
   "url": null,
   "headline": "Modelled TIVA has a lower carbon footprint than median-use sevoflurane for adult cases longer than about 22 minutes.",
   "key_numbers": [
    {
     "value": "22 min",
     "label": "point beyond which all TIVA scenarios beat median-consumption sevoflurane"
    },
    {
     "value": "4.01 kg CO₂e/h",
     "label": "added per hour by median sevoflurane, vs 0.04-0.60 for moderate-dose TIVA"
    },
    {
     "value": "99.5%",
     "label": "share of sevoflurane footprint due to the agent itself at 360 min"
    }
   ],
   "key_learning": [
    "Beyond 44 minutes even the most economical sevoflurane scenario exceeded all TIVA scenarios.",
    "In TIVA, consumables contributed most (50.9-60.4%), but syringes and lines made up no more than 22.9% of the total.",
    "The processed EEG sensor (up to 28.1%) and a metaraminol infusion (up to 21.5%) were notable TIVA hotspots; omitting them where not needed lowers the footprint.",
    "Low fresh gas flows or end-tidal control reduce the footprint of inhalational anaesthesia.",
    "For the first 22 minutes the median sevoflurane scenario was lower, so very short cases are less clear-cut."
   ],
   "why_it_matters": "Provides UK-based figures that directly address the concern that TIVA plastics outweigh volatile emissions, and points to avoidable TIVA extras such as monitors and infusions.",
   "try_this": "Review whether pEEG sensors and vasopressor infusions are needed on every TIVA case.",
   "caveats": "Modelled, healthy 70 kg adults, no drug waste included, pEEG sensor footprint likely overestimated; sevoflurane use was extrapolated from a 50-adult-patient-per-anaesthetist dataset.",
   "flags": []
  },
  {
   "id": "a05",
   "title": "Front-loaded heat, ocean inertia and the limits of GWP* for desflurane",
   "authors": "Kalmar AF, Rex S",
   "source": "Anaesthesia",
   "year": 2026,
   "type": "Editorial / opinion",
   "theme": "Anaesthetic gases",
   "design": "Correspondence (rebuttal) arguing from cumulative heat uptake",
   "doi": "10.1111/anae.70375",
   "url": null,
   "headline": "Authors argue desflurane's heat uptake is largely front-loaded and irreversible, dwarfing that of TIVA plastic, so GWP* does not excuse its use.",
   "key_numbers": [
    {
     "value": "152,000 MJ",
     "label": "heat transferred by emitting 30 ml of desflurane (about 1 h of anaesthesia)"
    },
    {
     "value": "53 g",
     "label": "extra plastic in a typical TIVA set, about 400 g CO₂"
    },
    {
     "value": "<0.4%",
     "label": "TIVA plastic's 100-year heat uptake relative to 30 ml desflurane"
    }
   ],
   "key_learning": [
    "The authors say cumulative heat uptake, not atmospheric temperature, is the better measure of climate impact because about 90% of heat ends up in the oceans.",
    "They argue GWP* is rate-based and favours past high emitters (grandfathering), so it should not justify continued desflurane use.",
    "On their calculation, a TIVA set's plastic is about 513 MJ over 100 years without carbon removal.",
    "They conclude TIVA plastic is orders of magnitude smaller in climate impact than desflurane.",
    "This is a direct reply to Slingo and Slingo (see a06); the two letters disagree on the right metric."
   ],
   "why_it_matters": "Gives context for a live scientific disagreement about how to count short-lived anaesthetic gases, useful if colleagues cite GWP* to question desflurane or TIVA decisions.",
   "try_this": null,
   "caveats": "Short opinion letter whose calculations are given only in brief and not independently reviewed here; the metric debate remains unresolved; no competing interests declared.",
   "flags": []
  },
  {
   "id": "a06",
   "title": "Desflurane and carbon-based economics",
   "authors": "Slingo JM, Slingo ME",
   "source": "Anaesthesia",
   "year": 2026,
   "type": "Editorial / opinion",
   "theme": "Anaesthetic gases",
   "design": "Correspondence critiquing use of GWP100 in a cost-effectiveness study (Leslie and Mullington), with GWP* recalculation",
   "doi": "10.1111/anae.70296",
   "url": null,
   "headline": "Authors argue GWP100 overstates desflurane's warming because it is short-lived; a contested view, rebutted in the Kalmar letter.",
   "key_numbers": [
    {
     "value": "-0.43 Mt/yr",
     "label": "desflurane CO₂e by their GWP* calculation, vs 1.38 Mt/yr using GWP100"
    },
    {
     "value": "−797",
     "label": "their proposed GWP* (kg CO₂e per kg), vs 2540 in the original study"
    },
    {
     "value": "14 years",
     "label": "half-life of desflurane cited in the argument"
    }
   ],
   "key_learning": [
    "The authors say GWP treats all gases as long-lived, so CO₂e for short-lived gases such as desflurane has no physical meaning and inflates footprints.",
    "Using GWP*, which weights changes in emission rate, they calculate desflurane's current effect as negative because global emissions have fallen since 2004.",
    "They state the GWP* parameters were derived for methane and would not apply to sevoflurane, whose lifetime is much shorter.",
    "They do not necessarily recommend GWP* as the replacement metric and accept that no simple metric exists for comparing volatile anaesthesia with TIVA.",
    "Kalmar and Rex (a05) publicly rebut this reasoning."
   ],
   "why_it_matters": "Explains the argument some colleagues cite against desflurane bans; knowing its basis and the rebuttal lets teams discuss metric choice without losing sight of other reasons to avoid desflurane.",
   "try_this": null,
   "caveats": "Opinion letter, not a full analysis; a negative CO₂e figure is a metric artefact, and the conclusion is contested by climate-science colleagues in a05.",
   "flags": []
  },
  {
   "id": "a07",
   "title": "Institutional readiness to deliver total intravenous anaesthesia for obstetric patients: a national Irish survey",
   "authors": "O'Loughlin C, O'Carroll RF, Kearsley R",
   "source": "Anaesthesia Reports",
   "year": 2026,
   "type": "Study",
   "theme": "TIVA & propofol",
   "design": "National cross-sectional survey of maternity units, 13 of 19 responding (one self-reported answer per unit)",
   "doi": "10.1002/anr3.70111",
   "url": null,
   "headline": "Many Irish maternity units were not fully equipped, trained or protocolised to give emergency TIVA when it is clinically required.",
   "key_numbers": [
    {
     "value": "5/13",
     "label": "units lacked immediate technical capability to give TIVA"
    },
    {
     "value": "0/13",
     "label": "units had a written protocol for obstetric TIVA"
    },
    {
     "value": "8/13",
     "label": "units estimated 0% of obstetric general anaesthetics used TIVA"
    }
   ],
   "key_learning": [
    "Equipment alone did not predict readiness: shared pumps, lack of immediate backup pumps and patchy pEEG use were all relevant.",
    "Although 92% of units had pEEG, only 62% used it routinely for obstetric general anaesthesia.",
    "Lack of exposure (85%) and preference for volatile techniques (77%) were the most common barriers; 54% of units had no resident training in obstetric TIVA.",
    "Concern about achieving rapid sequence induction with TIVA was raised by 54% of units.",
    "TIVA is required for malignant hyperthermia susceptibility, so units need the capability even if routine use is rare."
   ],
   "why_it_matters": "The focus is patient safety rather than carbon, but any push towards more TIVA, including in obstetric theatres, depends on having pumps, monitoring, training and protocols in place.",
   "try_this": "Check your obstetric theatre has an immediately available TCI pump, backup pump, pEEG and a written TIVA protocol.",
   "caveats": "Self-reported, one respondent per unit, 68% response, Irish setting only; readiness was not independently verified and staffing competence was not assessed.",
   "flags": []
  },
  {
   "id": "a08",
   "title": "Assessing the carbon footprint of inhalation anaesthesia, total intravenous anaesthesia, and spinal anaesthesia for a single surgical procedure: a prospective observational study",
   "authors": "Lechani L, Verdonk F, Daigne D, et al.",
   "source": "Br J Anaesth",
   "year": 2026,
   "type": "Study",
   "theme": "Regional & surgical",
   "design": "Single-centre prospective observational life cycle assessment, 123 operative hysteroscopies (72 inhalation, 22 TIVA, 29 spinal)",
   "doi": "10.1016/j.bja.2026.06.051",
   "url": null,
   "headline": "For operative hysteroscopy in one Paris hospital, spinal anaesthesia had the lowest footprint, then TIVA, then low-flow sevoflurane.",
   "key_numbers": [
    {
     "value": "10.8 kg CO₂e",
     "label": "median per case, low-flow sevoflurane inhalation anaesthesia"
    },
    {
     "value": "6.6 kg CO₂e",
     "label": "median per case, TIVA"
    },
    {
     "value": "5.5 kg CO₂e",
     "label": "median per case, spinal anaesthesia"
    }
   ],
   "key_learning": [
    "Volatile gases drove inhalation emissions (median 5.1 kg CO₂e), even though fresh gas flow was kept below 1 L/min.",
    "TIVA emissions were mainly pharmaceuticals; spinal emissions were mainly single-use devices, mostly the spinal set (1.5 kg CO₂e per set).",
    "Spinal anaesthesia also had the lowest cost (median 28.32 euros) and least plastic waste; pain scores were similar across groups.",
    "TIVA produced more propofol wastage than inhalation (median 150 mg vs 20 mg) and more plastic waste than inhalation.",
    "Electricity use was similar across techniques; French grid carbon intensity is low, so UK results may differ."
   ],
   "why_it_matters": "Adds real-world numbers for regional anaesthesia as a low-carbon option and shows device choice and propofol waste are the next targets for TIVA and spinal pathways.",
   "try_this": "Where clinically suitable, offer spinal anaesthesia for short procedures and review spinal pack contents.",
   "caveats": "Single centre, observational, technique chosen by clinicians (confounding possible); one procedure, French low-carbon electricity, carbon only (no ecotoxicity), spinal kit minimised, so possibly best case.",
   "flags": [
    "regional"
   ]
  },
  {
   "id": "a09",
   "title": "Environmental impact of propofol: A critical review of ecotoxicity and greenhouse effects",
   "authors": "Kalmar AF, Rex S, Groffen T, et al.",
   "source": "Best Pract Res Clin Anaesthesiol",
   "year": 2024,
   "type": "Review",
   "theme": "TIVA & propofol",
   "design": "Narrative critical review with simple carbon and environmental-risk calculations",
   "doi": "10.1016/j.bpa.2024.12.003",
   "url": null,
   "headline": "Propofol's ecotoxicity is low and its carbon footprint far below sevoflurane's, so ecotoxicity is not a reason to avoid TIVA.",
   "key_numbers": [
    {
     "value": "0.41",
     "label": "worst-case PEC/PNEC ratio for propofol, indicating low aquatic risk"
    },
    {
     "value": "776 g CO₂",
     "label": "per hour of propofol maintenance, including vial and plastics, no recycling"
    },
    {
     "value": "19 and 36 times",
     "label": "CO₂E of 1 h sevoflurane at minimal flow and at 2 L/min FGF, versus propofol"
    }
   ],
   "key_learning": [
    "Most propofol is excreted as conjugates, and the authors judge long-term persistence in aerobic conditions unlikely, though no direct aerobic degradation studies exist.",
    "Propofol is a small share of pharmaceutical load in hospital sewage; sevoflurane breakdown products (HFIP, TFA) are PFAS-type compounds that current water treatment cannot remove.",
    "Packaging and excipients drive propofol's carbon cost, not the drug itself; 2% vials roughly halve emissions per gram given (554 g vs 1086 g CO₂ per 1000 mg).",
    "The authors argue that avoiding waste propofol by choosing 1% is counterproductive, because extra plastic outweighs the small extra drug emissions.",
    "Unused propofol should still go into medical waste for incineration, not down the sink; empty sevoflurane bottles also need hazardous-waste incineration."
   ],
   "why_it_matters": "Ecotoxicity concerns are sometimes raised against TIVA. This review gives teams a quantified answer and a packaging point (2% vials) that is relevant to local propofol procurement.",
   "try_this": "Check whether 2% propofol is stocked for adult TIVA and discuss it with pharmacy and procurement.",
   "caveats": "Narrative review, not systematic; propofol conjugate toxicity is untested and several authors declare industry funding or consultancy (including propofol manufacturers); sevoflurane figures use GWP20 and include production.",
   "flags": []
  },
  {
   "id": "a10",
   "title": "Greenhouse gas impact from medical emissions of halogenated anaesthetic agents: a sales-based estimate",
   "authors": "Talbot A, Holländer HC, Bentzer P.",
   "source": "Lancet Planet Health",
   "year": 2025,
   "type": "Study",
   "theme": "Anaesthetic gases",
   "design": "Sales-data modelling, 91 countries (about 80% of world population), 2014-2023, with Gas Man substitution simulation",
   "doi": "10.1016/S2542-5196(25)00027-0",
   "url": null,
   "headline": "Global halogenated anaesthetic emissions are falling as high-income countries cut desflurane, but desflurane use is rising in middle-income countries.",
   "key_numbers": [
    {
     "value": "-27%",
     "label": "global impact, 2754 to 2005 kt CO₂e (2014 to 2023)"
    },
    {
     "value": "-73%",
     "label": "theoretical fall if desflurane, isoflurane and halothane were replaced by sevoflurane (2023)"
    },
    {
     "value": "+151%",
     "label": "desflurane impact in upper-middle-income countries, 125 to 313 kt CO₂e"
    }
   ],
   "key_learning": [
    "The fall since 2014 is driven mainly by reduced desflurane use in high-income countries (a 52% fall in their desflurane impact).",
    "High-income countries produced 92% of the impact in 2014 and 71% in 2023, as upper-middle-income countries' share rose from 7% to 23%.",
    "The expected EU and UK desflurane phase-out, replaced by sevoflurane, would cut the impact in those regions by 69% but the global total by only 14%.",
    "Per-capita impact varies widely between countries; the UK figure for 2023 (0.253 kg CO₂e) is far below Japan's (2.509).",
    "The substitution result held in sensitivity analyses; the authors call for a global agreement on desflurane."
   ],
   "why_it_matters": "It puts UK desflurane decommissioning in global context: the national change is worthwhile but a modest part of the global picture. It also supports sevoflurane over isoflurane where a volatile is used.",
   "try_this": null,
   "caveats": "Modelled from commercial sales data, assuming all purchased agent is vented and excluding production emissions and gas capture; roughly 80% population coverage and no data for most low-income countries.",
   "flags": []
  },
  {
   "id": "a11",
   "title": "Decarbonizing Care Delivery Quality Improvement Workbook: Lowering Emissions from Anesthetic Gases",
   "authors": "Institute for Healthcare Improvement",
   "source": "Institute for Healthcare Improvement",
   "year": 2024,
   "type": "Guideline / toolkit",
   "theme": "Anaesthetic gases",
   "design": "QI workbook with templates and worked US examples (Model for Improvement)",
   "doi": null,
   "url": "https://www.ihi.org/library/tools/decarbonizing-care-delivery-quality-improvement-workbook-lowering-emissions",
   "headline": "A set of ready-to-use QI templates for planning projects to cut anaesthetic gas emissions, with worked desflurane and nitrous oxide examples.",
   "key_numbers": [
    {
     "value": "2540",
     "label": "GWP100 of desflurane quoted in the Northern Light Health example"
    },
    {
     "value": "23.7%",
     "label": "share of Scope 1 emissions from N2O at one Stanford campus (example)"
    },
    {
     "value": "<9.5%",
     "label": "of purchased N2O reached patients at Stanford, per the example"
    }
   ],
   "key_learning": [
    "Six tools are provided: aim statement, driver diagram, change ideas tracker, PDSA form, PDSA ramp and measurement strategy.",
    "Suggested strategies are lowering default fresh gas flow, removing desflurane, TIVA where possible, and replacing piped nitrous oxide with E-cylinders.",
    "Clinician engagement tactics include emissions feedback to groups, point-of-use labelling or traffic-light colour coding, and education in existing teaching.",
    "Worked measurement sets pair an outcome (emissions), process (purchases and use) and balancing measures such as PACU recovery time.",
    "Test small with PDSA cycles and scale up in steps, for example one hospital then the wider system."
   ],
   "why_it_matters": "It offers a structure for a local gas-reduction project that can be adapted to NHS QI methods, and shows how to include a balancing measure.",
   "try_this": "Write a one-line aim with a numerical target, scope and date for your theatre suite's gas use.",
   "caveats": "A US planning toolkit with illustrative examples, not evidence of effect; undated, and the example figures come from the organisations' own reports and are unverified here.",
   "flags": []
  },
  {
   "id": "a12",
   "title": "Impact of desflurane removal from the operating room on carbon dioxide emissions at a tertiary academic medical centre: a retrospective cohort study",
   "authors": "Seibold E-L, Wachtendorf LJ, Needham MJ, et al.",
   "source": "Br J Anaesth",
   "year": 2025,
   "type": "Study",
   "theme": "Anaesthetic gases",
   "design": "Single-centre retrospective cohort with interrupted time series, 124,428 adults, 2014-2022 (Boston, US)",
   "doi": "10.1016/j.bja.2025.05.031",
   "url": null,
   "headline": "Removing desflurane cut per-patient anaesthetic emissions substantially; afterwards, nitrous oxide and high fresh gas flow were the main remaining drivers.",
   "key_numbers": [
    {
     "value": "-82.8%",
     "label": "mean per-patient CO₂e, 83.1 kg to 14.3 kg (2014 to 2022)"
    },
    {
     "value": "~900 tonnes",
     "label": "projected annual CO₂e saving from eliminating desflurane"
    },
    {
     "value": "73%",
     "label": "N2O's relative contribution to emissions after desflurane was eliminated"
    }
   ],
   "key_learning": [
    "Emissions were calculated from minute-by-minute inspired agent concentrations and fresh gas flow, not purchase records.",
    "Restricting desflurane lowered emissions by 1.53 kg per patient and full elimination a further 0.50 kg, after adjustment.",
    "Before elimination, desflurane contributed 74% of emissions; afterwards N2O and fresh gas flow above 3.42 L/min were the dominant predictors.",
    "Provider-level variation in N2O use and flow persisted after desflurane went, so feedback and decision support are the suggested next steps.",
    "Elimination did not appear to affect recovery safety in the authors' earlier work at the same centre."
   ],
   "why_it_matters": "It shows with real-world data what happens after desflurane goes: N2O and fresh gas flow become the main levers, which fits current UK practice.",
   "try_this": "Review how often N2O is used in theatres and feed back fresh gas flow data to anaesthetists.",
   "caveats": "Single US academic centre, retrospective and calculated rather than measured emissions; the abstract gives 82.8% but the editor's points and conclusions say about 78-80%; some authors declare industry links.",
   "flags": []
  },
  {
   "id": "a13",
   "title": "It's time to stop using nitrous oxide for pediatric mask induction",
   "authors": "Gordon DW, Chatterjee D, McGain F.",
   "source": "Pediatr Anesth",
   "year": 2024,
   "type": "Editorial / opinion",
   "theme": "Nitrous oxide",
   "design": "Perspective article (expert opinion) addressing seven common justifications",
   "doi": "10.1111/pan.14778",
   "url": null,
   "headline": "The authors argue nitrous oxide has no proven benefit in paediatric mask induction and compromises preoxygenation, staff exposure and the environment.",
   "key_numbers": [
    {
     "value": "77%",
     "label": "of surveyed SPA respondents use at least 50% N2O for mask induction"
    },
    {
     "value": "3.5x",
     "label": "emissions of a 1 h sevoflurane anaesthetic with 5 min of 70% N2O induction"
    },
    {
     "value": "75%-95%",
     "label": "of purchased N2O leaks from central pipelines before clinical use"
    }
   ],
   "key_learning": [
    "Children desaturate faster than adults, and laryngospasm in the presence of 70% N2O leads to quicker, deeper desaturation than after preoxygenation.",
    "Switching N2O off once the child is asleep gives little time for preoxygenation before the stage when laryngospasm is most likely.",
    "The authors say the second-gas effect adds little with sevoflurane, and that N2O did not shorten time to loss of lash reflex in the cited study.",
    "Premedication, parental presence, preparation and screen distraction are offered as alternatives for calm mask acceptance.",
    "N2O also carries occupational exposure concerns and a GWP of 265 times CO₂."
   ],
   "why_it_matters": "It links airway safety, staff exposure and carbon in one argument, and supports dropping routine N2O from children's inhalational induction.",
   "try_this": "Discuss in your paediatric team whether routine N2O is needed for mask induction, and trial distraction or premedication.",
   "caveats": "Opinion piece without new data; the safety argument rests on physiological reasoning and indirect evidence, and one author declares grant funding and a patent-related interest.",
   "flags": [
    "airway"
   ]
  },
  {
   "id": "a15",
   "title": "Nitrous oxide for labour analgesia: whose dilemma is it?",
   "authors": "Adansi D, Knagg R, Desai N.",
   "source": "Anaesthesia",
   "year": 2025,
   "type": "Editorial / opinion",
   "theme": "Nitrous oxide",
   "design": "Editorial discussing patient and midwife survey/interview studies",
   "doi": "10.1111/anae.16688",
   "url": null,
   "headline": "Removing nitrous oxide from maternity units to cut emissions raises equity, patient-choice and staff-exposure questions as well as carbon ones.",
   "key_numbers": [
    {
     "value": "1247",
     "label": "UK midwife survey responses, about 3% of eligible midwives"
    },
    {
     "value": "94%",
     "label": "of those midwives worried N2O removal would reduce labour analgesia quality"
    },
    {
     "value": "23%",
     "label": "of those midwives confident N2O levels were monitored or within limits"
    }
   ],
   "key_learning": [
    "Theatre N2O use is now largely gone in UK general theatres, so maternity units are the main remaining target for N2O emissions.",
    "N2O is valued for easy set-up, quick onset and offset, and patient control, and needs no anaesthetist or extra monitoring.",
    "Reduced N2O availability could delay analgesia for groups already less likely to receive their requested pain relief or neuraxial analgesia, such as Black and Asian patients.",
    "In the cited studies, patients felt the environmental footprint should be discussed antenatally but said it would not change their choice.",
    "The authors urge caution because the cited samples were small, self-selected and from limited settings."
   ],
   "why_it_matters": "Decisions on maternity N2O involve anaesthetists, midwives and patients. This editorial frames the equity and staff-exposure issues to consider alongside emissions, including monitoring of workplace levels.",
   "try_this": "Raise N2O occupational monitoring and patient information about environmental impact at your maternity multidisciplinary meeting.",
   "caveats": "Editorial opinion citing small, possibly unrepresentative studies; only part of the document was legible (about two of three pages), so the final section was not read.",
   "flags": [
    "pain",
    "regional"
   ]
  },
  {
   "id": "a16",
   "title": "The environmental footprint and ecotoxicity of sevoflurane and propofol anaesthesia: a retrospective observational modelling study",
   "authors": "Bernat M, Kalmar A, Cuvillon P, et al.",
   "source": "Br J Anaesth",
   "year": 2026,
   "type": "Study",
   "theme": "TIVA & propofol",
   "design": "Retrospective observational modelling study, three French hospitals (10,717 TIVA, 7207 TCIA, 15,461 manual sevoflurane cases)",
   "doi": "10.1016/j.bja.2026.03.042",
   "url": null,
   "headline": "Modelled water contamination was lower with propofol TIVA than with sevoflurane, because sevoflurane breaks down to persistent trifluoroacetic acid (TFA).",
   "key_numbers": [
    {
     "value": "29–35M m³",
     "label": "TFA-contaminated water after 10 years, halogenated strategies (modelled)"
    },
    {
     "value": "2.6–2.9M m³",
     "label": "propofol-contaminated water at plateau (~5 years), TIVA (modelled)"
    },
    {
     "value": "1000 h/yr",
     "label": "anaesthesia hours assumed in the 10-year simulation"
    }
   ],
   "key_learning": [
    "Sevoflurane degrades to TFA, which accumulates irreversibly; propofol residues are biodegradable and level off in the model.",
    "Modelled contamination from TFA rises linearly over time, whereas propofol reaches a plateau after roughly five years.",
    "Propofol binds to sludge, so incineration of wastewater sludge largely removes it; TFA stays in effluent.",
    "The authors' propofol estimates are likely overstated, as the model ignores biodegradation and sludge incineration."
   ],
   "why_it_matters": "Carbon is not the only environmental argument. Ecotoxicity and PFAS-type persistence add weight to choosing TIVA, or optimised low-flow sevoflurane, where clinically suitable.",
   "try_this": "Treat sevoflurane use as a persistent-pollutant issue as well as a carbon one when discussing agent choice locally.",
   "caveats": "Modelled from pharmacy records at three hospitals, each using one strategy; contaminant comparisons are not equal ecological harm, and the TFA threshold used is conservative and may change.",
   "flags": []
  },
  {
   "id": "a17",
   "title": "Cost-Effectiveness of Propofol (Diprivan) Versus Inhalational Anesthetics to Maintain General Anesthesia in Noncardiac Surgery in the United States",
   "authors": "Kampmeier T, Rehberg S, Alsaleh AJO, et al.",
   "source": "Value Health",
   "year": 2021,
   "type": "Study",
   "theme": "TIVA & propofol",
   "design": "Economic simulation models (inpatient and ambulatory), inputs from an RCT meta-analysis, US costs",
   "doi": "10.1016/j.jval.2021.01.008",
   "url": null,
   "headline": "In a US cost model, propofol TIVA saved about 11 USD per patient because fewer patients had PONV and PACU stays were shorter.",
   "key_numbers": [
    {
     "value": "$11",
     "label": "saved per patient with TIVA, inpatient model (±$10.73)"
    },
    {
     "value": "$11",
     "label": "saved per patient with TIVA, ambulatory model (±$9.81)"
    },
    {
     "value": "39%",
     "label": "lower relative PONV risk with propofol, from meta-analysis cited"
    }
   ],
   "key_learning": [
    "Higher drug costs with propofol were more than offset by less PONV, shorter PACU stay and fewer rescue antiemetics.",
    "Savings were robust across probabilistic and deterministic sensitivity analyses.",
    "PACU cost per minute and the PONV rate were among the most influential inputs.",
    "The model supports guideline advice favouring propofol TIVA where PONV risk matters."
   ],
   "why_it_matters": "The argument that TIVA costs more is not settled by drug prices alone. Recovery-side savings may support low-carbon practice, though NHS costs would differ from US costs.",
   "try_this": "Include PONV, rescue antiemetic and PACU time in any local cost comparison of TIVA and volatile anaesthesia.",
   "caveats": "Modelled on historic trial data and US costs, not prospective data; funded by Fresenius Kabi, which makes propofol, and two authors are its employees.",
   "flags": []
  },
  {
   "id": "a18",
   "title": "Comparison of low-fresh gas flow technique to standard technique of sevoflurane induction in children: a randomized controlled trial",
   "authors": "Singh A, Sinha R, Aravindan A, et al.",
   "source": "Pediatr Anesth",
   "year": 2019,
   "type": "Study",
   "theme": "Anaesthetic gases",
   "design": "Single-centre randomised controlled trial, 50 children aged 1-5 years (ophthalmic surgery, LMA)",
   "doi": "10.1111/pan.13582",
   "url": null,
   "headline": "Dropping fresh gas flow to 1 L/min after mask application roughly halved sevoflurane use during paediatric induction without worsening conditions.",
   "key_numbers": [
    {
     "value": "4.2 vs 9.0 mL",
     "label": "sevoflurane used at induction, low flow vs standard"
    },
    {
     "value": "4.8 mL",
     "label": "less sevoflurane per induction (95% CI 4.25–5.33)"
    },
    {
     "value": "6.16 tons CO₂e",
     "label": "estimated annual saving at the authors' hospital (calculated)"
    }
   ],
   "key_learning": [
    "Both groups were primed at 6 L/min with 8% sevoflurane; the low-flow group then dropped to 1 L/min after mask application.",
    "Time to successful LMA insertion, heart rate and need for rescue propofol did not differ between groups.",
    "Authors estimate most sevoflurane in a short case is used during induction, so this phase is worth targeting.",
    "Depth of anaesthesia was judged clinically, not with BIS, and no premedication was used."
   ],
   "why_it_matters": "Paediatric gas inductions are a routine, easily changed source of volatile use. A flow reduction after the mask is on costs nothing and needs no new equipment.",
   "try_this": "After mask application in paediatric gas inductions, reduce fresh gas flow, then check induction conditions on your own machine.",
   "caveats": "Small single-centre trial in healthy children having short ophthalmic procedures; carbon and cost savings are extrapolations by the authors, not measured outcomes.",
   "flags": [
    "airway"
   ]
  },
  {
   "id": "a19",
   "title": "Skills in total intravenous anaesthesia facilitate reduced volatile anaesthetic consumption",
   "authors": "Bernat M, Colombini N, Bouvet L, et al.",
   "source": "Br J Anaesth",
   "year": 2024,
   "type": "Study",
   "theme": "TIVA & propofol",
   "design": "Retrospective single-centre analysis of pharmacy purchasing data 2015-2022 (correspondence)",
   "doi": "10.1016/j.bja.2023.06.047",
   "url": null,
   "headline": "At a French hospital with TIVA skills and equipment, awareness work coincided with a 95% fall in anaesthetic greenhouse gas emissions.",
   "key_numbers": [
    {
     "value": "45 → 2.2 kg",
     "label": "CO₂e per anaesthetic, 2016 to 2022"
    },
    {
     "value": "99% and 90%",
     "label": "fall in desflurane and sevoflurane purchases"
    },
    {
     "value": "11%",
     "label": "rise in propofol purchases"
    }
   ],
   "key_learning": [
    "Use of all volatile agents fell, not just desflurane, in a department already skilled in TIVA and equipped for it.",
    "The biggest drop followed a local task force and education, with no formal change in policy or protocol.",
    "Propofol purchase data included waste, and emissions were still much lower.",
    "Skills and devices need to be taught to trainees so that they can choose the technique."
   ],
   "why_it_matters": "Shows that a department can cut volatile use substantially through training and awareness, if TIVA skills and pumps are available to every theatre.",
   "try_this": "Check every theatre has TIVA pumps and that trainees get supervised TIVA teaching.",
   "caveats": "Retrospective purchasing data from one hospital; association not causation, and individual patient techniques are unknown. Brief correspondence, not a full trial.",
   "flags": []
  },
  {
   "id": "a20",
   "title": "The carbon footprint of general anaesthesia in adult patients: a multicentre observational comparison of intravenous and inhalation anaesthetic strategies in 35,242 procedures",
   "authors": "Bernat M, Cuvillon P, Brieussel T, et al.",
   "source": "Br J Anaesth",
   "year": 2025,
   "type": "Study",
   "theme": "TIVA & propofol",
   "design": "Multicentre retrospective observational study, three French university hospitals, 35,242 procedures",
   "doi": "10.1016/j.bja.2025.01.043",
   "url": null,
   "headline": "Propofol TIVA had the lowest drug-related carbon footprint per hour, ahead of target-controlled and manually optimised low-flow sevoflurane.",
   "key_numbers": [
    {
     "value": "0.4 kg CO₂e/h",
     "label": "TIVA, principal anaesthetic drugs per hour of anaesthesia"
    },
    {
     "value": "3.1 kg CO₂e/h",
     "label": "sevoflurane in TCIA mode"
    },
    {
     "value": "3.8 kg CO₂e/h",
     "label": "manually optimised sevoflurane"
    }
   ],
   "key_learning": [
    "Each hospital used one strategy, so this compares real-world practice, not individual patients.",
    "TIVA generated more plastic: 72 g per procedure versus 18 g (TCIA) and 27 g (manual sevoflurane).",
    "If using volatiles, optimised low-flow or TCIA is much better than non-optimised use.",
    "Authors note TIVA-only practice worldwide could cause supply, plastic and water-contamination issues."
   ],
   "why_it_matters": "Gives modern comparison data for optimised sevoflurane rather than desflurane or N2O, helping teams choose between TIVA and efficient low-flow volatile use.",
   "try_this": "If you use volatiles, audit fresh gas flow and consider recycling or reducing TIVA plastics such as syringe packaging.",
   "caveats": "Non-randomised, patient mix and study periods differed by site, and pharmacy orders were used rather than measured use. Two authors declare links to GE Healthcare.",
   "flags": []
  },
  {
   "id": "a21",
   "title": "Desflurane's climate burden and the PFAS legacy of volatile anaesthetics",
   "authors": "Costello ST, Rex S, Kalmar AF",
   "source": "Anaesth Intensive Care",
   "year": 2026,
   "type": "Editorial / opinion",
   "theme": "Anaesthetic gases",
   "design": "Point of View article using Australian national data and estimates",
   "doi": "10.1177/0310057X261467780",
   "url": null,
   "headline": "Desflurane is a disproportionate climate problem, while PFAS-type persistence is a feature of all fluorinated volatile anaesthetics.",
   "key_numbers": [
    {
     "value": "3.1% vs 59.8%",
     "label": "desflurane share of volatile cases vs volatile CO₂e, Australia 2023"
    },
    {
     "value": "approx. 58.5%",
     "label": "estimated fall in volatile emissions if desflurane replaced by sevoflurane"
    },
    {
     "value": "approx. 29.8 t/yr",
     "label": "estimated TFA generated by volatile anaesthesia in Australia"
    }
   ],
   "key_learning": [
    "Stopping desflurane is one of the largest emission cuts an individual anaesthetist can make, without meaningful clinical compromise on the authors' reading.",
    "Sevoflurane, desflurane and isoflurane all meet the OECD PFAS definition and degrade to trifluoroacetic acid.",
    "The EU has prohibited desflurane since 1 January 2026, except where alternatives cannot be used medically.",
    "Climate and PFAS impacts are separate; low global warming potential does not mean harmless."
   ],
   "why_it_matters": "UK desflurane use is already low in many trusts, but this strengthens the case to finish phasing it out and to keep volatile use as low as practical.",
   "try_this": "Check whether desflurane is still stocked and, if so, ask who uses it and why.",
   "caveats": "Opinion piece using Australian figures and modelled TFA yields; author SR reports honoraria from Viatris. Not a systematic analysis.",
   "flags": []
  },
  {
   "id": "a22",
   "title": "Evaluating methoxyflurane (Penthrox) as an alternative to Entonox for colonoscopy in the Scottish Highlands: a single centre sustainable quality improvement project",
   "authors": "Neelankavil Davis G, Nadikuditi S, Chandler L, et al.",
   "source": "SusQI project report, NHS Highland / Green Healthcare Scotland",
   "year": 2026,
   "type": "QI project",
   "theme": "Nitrous oxide",
   "design": "Single-centre SusQI pilot, non-randomised; 57 Penthrox vs 554 Entonox colonoscopies; modelled carbon (cradle-to-grave)",
   "doi": null,
   "url": null,
   "headline": "Self-administered Penthrox looked feasible for colonoscopy and modelled at about 96% lower carbon than Entonox, at higher drug cost.",
   "key_numbers": [
    {
     "value": "28.3 vs 1.1 kg",
     "label": "modelled CO₂e per procedure, Entonox vs Penthrox"
    },
    {
     "value": "20,163 kg CO₂e",
     "label": "modelled annual saving at 742 procedures per year (96%)"
    },
    {
     "value": "91.2% vs 95.8%",
     "label": "colonoscopy completion, Penthrox vs Entonox (p=0.170)"
    }
   ],
   "key_learning": [
    "Penthrox alone was used in 57 of 2,373 colonoscopies; escalation to Entonox was allowed, and patients needing other agents were excluded from the comparison.",
    "Completion, duration, recovery time and comfort scores were statistically similar, and no drug-related adverse events were recorded in either group.",
    "Carbon saving is modelled from LCA data, assumed activity and local transport and waste factors, not directly measured.",
    "Penthrox cost £13.44 more per procedure (£16.02 vs £2.58), about £9,973 extra per year at the modelled volume.",
    "Patients and endoscopists were largely positive, but only 31 patients and 10 of 18 endoscopists responded."
   ],
   "why_it_matters": "Entonox is a major source of nitrous oxide emissions in many NHS endoscopy units. A low-dose alternative that patients self-administer could cut that footprint, if safety and cost hold up locally.",
   "try_this": "Ask your endoscopy or day-surgery unit how much Entonox it uses and whether a Penthrox pilot with a local protocol is feasible.",
   "caveats": "Small, single-centre, non-randomised pilot; the authors state it cannot establish equivalent effectiveness or safety, and only 57 patients received Penthrox.",
   "flags": [
    "pain"
   ]
  },
  {
   "id": "a23",
   "title": "Hampshire Hospitals Daisygrip reusable tourniquet trial",
   "authors": "Wells L, Sherwood A-R, Vieira M, et al.",
   "source": "SusQI project report, Hampshire Hospitals NHS Foundation Trust",
   "year": 2026,
   "type": "QI project",
   "theme": "Theatre practice & waste",
   "design": "Multisite SusQI trial in phlebotomy (4 weeks, 3 sites); cradle-to-grave carbon estimate; patient (n=463) and staff surveys",
   "doi": null,
   "url": null,
   "headline": "Swapping disposable for reusable venepuncture tourniquets was projected to save about 5,734 kg CO₂e and £8,020 a year in phlebotomy.",
   "key_numbers": [
    {
     "value": "24.9 g CO₂e",
     "label": "per disposable tourniquet, including packaging and waste"
    },
    {
     "value": "5,734.3 kg CO₂e",
     "label": "projected annual saving from the switch, phlebotomy alone"
    },
    {
     "value": "91%",
     "label": "of patients happy to use a reusable tourniquet again"
    }
   ],
   "key_learning": [
    "Footprint comparison: 6,741.8 kg CO₂e a year for disposables against 1,004.6 kg CO₂e for reusables, for about 270,000 blood tests.",
    "Cleaning wipes were the main added burden; reusing the existing patient wipe between uses cut the cleaning emissions by 83%.",
    "Staff were less positive than patients, mainly over skin pinching and difficulty getting the tourniquet tight enough.",
    "Infection control asked that some inpatient areas keep disposables, so the target was 80% replacement, not 100%."
   ],
   "why_it_matters": "Single-use tourniquets are a small, easy item to target, and the same product could suit theatre and ward settings. The work shows how a simple item swap needs IPC and staff buy-in.",
   "try_this": "Count how many single-use tourniquets your theatres use in a year and ask IPC what cleaning protocol would permit reusables.",
   "caveats": "Phlebotomy, not theatre; a 4-week trial with annual figures projected from 2025 activity, and the report is a local project not peer reviewed.",
   "flags": []
  },
  {
   "id": "a24",
   "title": "The 'Great Theatre Turn-off': what do we need to do?",
   "authors": "Barker K, Dunn G, Ralph M",
   "source": "Anaesthesia",
   "year": 2026,
   "type": "Editorial / opinion",
   "theme": "Theatre practice & waste",
   "design": "Editorial with extrapolated estimates",
   "doi": "10.1111/anae.70309",
   "url": null,
   "headline": "Many theatre building services run 24/7 with little use; switching off or removing them could cut carbon and cost.",
   "key_numbers": [
    {
     "value": "up to 70%",
     "label": "potential HVAC energy saving from automated out-of-hours switch-off"
    },
    {
     "value": "~75,000 t",
     "label": "CO₂e a year (and ~£44 million) if HVAC switch-off were extrapolated UK-wide"
    },
    {
     "value": "0.28% per day",
     "label": "residual 7-bar air use in orthopaedic surgery (audit)"
    }
   ],
   "key_learning": [
    "HVAC, 7-bar air, central vacuum and anaesthetic gas scavenging are targeted, plus water and scrub sinks.",
    "Ultra-clean ventilation fans need not run when a theatre is empty, according to the cited guidance.",
    "Gas scavenging often runs 24/7; the authors suggest an overnight shutdown protocol or linking it to volatile use.",
    "Many 7-bar air outlets are barely used, as air tools are replaced by mains-powered ones."
   ],
   "why_it_matters": "Out-of-hours energy use is a large, mostly estate-controlled source of theatre emissions. Clinical teams can ask estates and infection control to review settings.",
   "try_this": "Ask estates whether theatre ventilation has an automated out-of-hours setback and whether scavenging runs overnight.",
   "caveats": "Editorial; national figures are extrapolations from Scottish reviews and cited sources, and recommendations need local safety and infection-control review.",
   "flags": []
  },
  {
   "id": "a25",
   "title": "Frontline readiness to implement the consensus guidelines on sterile gowns for single-shot spinal anaesthesia: a survey from Northern Ireland",
   "authors": "McAlary D, Turbitt L, Hogg R",
   "source": "Anaesthesia",
   "year": 2026,
   "type": "Study",
   "theme": "Regional & surgical",
   "design": "Survey of anaesthetists in Northern Ireland, 141 respondents (correspondence)",
   "doi": "10.1111/anae.70335",
   "url": null,
   "headline": "Most Northern Ireland anaesthetists accept that sterile gowns for single-shot spinals are not essential, but 84% still always wear one.",
   "key_numbers": [
    {
     "value": "118 (84%)",
     "label": "always wear a sterile gown currently"
    },
    {
     "value": "32 (23%)",
     "label": "would stop gowning after the guidance"
    },
    {
     "value": "76 (54%)",
     "label": "answered 'maybe' to stopping"
    }
   ],
   "key_learning": [
    "Awareness of the guidance was high (87%) and 84% agreed core aseptic practice matters more than the gown.",
    "Barriers were practical and cultural: no sterile hand towel without the gown pack, slow local policy change, and medicolegal worry.",
    "Authors suggest packs should include a hand towel or rapid-drying antisepsis should be provided.",
    "Publishing guidance alone is unlikely to change behaviour."
   ],
   "why_it_matters": "Omitting gowns for single-shot spinals saves money and waste, but only if local policy, pack contents and reassurance support it.",
   "try_this": "Ask infection control to review local spinal gown policy and whether packs include a sterile hand towel.",
   "caveats": "Short survey, 141 of 392 anaesthetists (about 36%) responded, so non-response bias is likely; reports stated intentions, not behaviour.",
   "flags": [
    "regional"
   ]
  },
  {
   "id": "a26",
   "title": "The carbon footprint of surgical operations: 2023–2025 systematic review update",
   "authors": "Savio A, Marchi B, Roletto A, et al.",
   "source": "PLOS One",
   "year": 2026,
   "type": "Review",
   "theme": "Measuring carbon",
   "design": "PRISMA systematic review, 26 studies (2023–2025)",
   "doi": "10.1371/journal.pone.0349415",
   "url": null,
   "headline": "Reported surgical carbon footprints vary hugely, mostly from consumables and energy, and methods are too inconsistent to compare reliably.",
   "key_numbers": [
    {
     "value": "26",
     "label": "studies included in the review"
    },
    {
     "value": "<5 to >400 kg",
     "label": "CO₂e per operation, from minor to complex single-stage procedures"
    },
    {
     "value": "30–80%",
     "label": "possible footprint reduction with mitigation strategies in many cases"
    }
   ],
   "key_learning": [
    "Hotspots were consumable materials and energy use; whole multistage patient pathways reached about 1,000 kg CO₂e.",
    "Where desflurane or nitrous oxide were used, they often dominated the anaesthetic footprint.",
    "One centre moving to propofol/remifentanil TIVA cut anaesthesia-related emissions to 16.6% of the procedural total.",
    "Studies differ in system boundaries and methods, so numbers from different papers cannot be directly compared."
   ],
   "why_it_matters": "Gives theatre teams a literature-based map of where surgical emissions sit, and shows that consumables and energy matter alongside gases. It also warns against quoting single figures out of context.",
   "try_this": "Use the hotspot list to check which of your most common procedures rely on single-use items that could be reusable.",
   "caveats": "Review of published LCAs with substantial methodological heterogeneity; the 30–80% reduction is a pooled impression of mitigation reports, not a pooled effect estimate.",
   "flags": []
  },
  {
   "id": "a27",
   "title": "The carbon footprint of group and save in elective and emergency surgery",
   "authors": "Robinson AV, Moses O, Bass JA, et al.",
   "source": "Ann R Coll Surg Engl",
   "year": 2026,
   "type": "Study",
   "theme": "Measuring carbon",
   "design": "Single-trust retrospective analysis, 15,293 operations and 637 transfused cases over 6 months; bottom-up carbon estimate",
   "doi": "10.1308/rcsann.2024.0073",
   "url": null,
   "headline": "A second preoperative group and save in low-transfusion elective surgery carries a measurable carbon cost that could be avoided.",
   "key_numbers": [
    {
     "value": "0.43 kg CO₂e",
     "label": "per group and save, inpatient sample"
    },
    {
     "value": "7 kg CO₂e",
     "label": "per group and save, outpatient sample (includes patient travel)"
    },
    {
     "value": "9 tonnes CO₂e",
     "label": "possible yearly saving by dropping second G&S where transfusion rate <1%"
    }
   ],
   "key_learning": [
    "Transfusion rates differ widely by operation, from near zero in laparoscopic cholecystectomy and hernia repair to about 94% in open cardiac surgery.",
    "Most transfusions happened after the day of surgery; only 36 elective cases needed intraoperative transfusion.",
    "The outpatient figure is high largely because the second sample needs a separate hospital visit, estimated at 6.56 kg CO₂e travel.",
    "Authors suggest procedure-specific G&S guidance, and day-of-surgery sampling where testing is needed."
   ],
   "why_it_matters": "Preoperative bloods are routine in many pathways. Anaesthetic preassessment teams can reduce carbon, cost and patient visits by testing only where transfusion is plausible.",
   "try_this": "Review the hospital's G&S policy against local transfusion rates for your commonest elective operations.",
   "caveats": "Single trust, coded data, no full life cycle analysis; the authors regard the carbon estimate as conservative and the 9-tonne figure as an estimate.",
   "flags": []
  },
  {
   "id": "a28",
   "title": "Minimising Harm beyond the Patient: The Ecological Advantages of Regional Anaesthesia",
   "authors": "Verheggen A, Vanclooster E, Kalmar AF",
   "source": "IntechOpen (book chapter, Regional Anesthesia – New Insights)",
   "year": 2026,
   "type": "Review",
   "theme": "Regional & surgical",
   "design": "Narrative book chapter drawing on published life cycle data",
   "doi": "10.5772/intechopen.1013463",
   "url": "https://www.intechopen.com/online-first/1229973",
   "headline": "Regional anaesthesia avoids volatile and nitrous oxide emissions, with a far smaller footprint than volatile-based general anaesthesia.",
   "key_numbers": [
    {
     "value": "~1.5 kg CO₂e",
     "label": "cradle-to-grave footprint of locoregional anaesthesia, typical"
    },
    {
     "value": "17–442 kg",
     "label": "CO₂e for volatile-based general anaesthesia, depending on flow and agent"
    },
    {
     "value": "~137 g CO₂e",
     "label": "added by midazolam sedation, including syringe and needle"
    }
   ],
   "key_learning": [
    "Volatile agents are PFAS as well as greenhouse gases, adding a persistent-pollution argument beyond carbon.",
    "Regional footprint comes mostly from consumables (about 1,500 g CO₂e), so avoiding unneeded items still matters.",
    "When general anaesthesia is needed, TIVA with sensible disposables is far lower carbon than volatile techniques.",
    "Nitrous oxide at high fresh gas flows is a large emission source and an ozone-depleting gas."
   ],
   "why_it_matters": "Supports offering regional techniques where clinically suitable, with a carbon and chemical pollution benefit alongside patient-centred advantages.",
   "try_this": "Where blocks are a reasonable option, discuss them in preassessment and rationalise what goes in your block pack.",
   "caveats": "Narrative chapter by clinicians, not a systematic review; footprints depend on assumed durations, agents and flows, and the comparison is of modelled values.",
   "flags": [
    "regional"
   ]
  },
  {
   "id": "a29",
   "title": "Reducing the Carbon Footprint of Hand Surgery: An Environmental Analysis of the Wide Awake Local Anesthesia No Tourniquet Approach for Pediatric Trigger Thumb Release",
   "authors": "Shulkin A, Doucet O, Laassassy I, et al.",
   "source": "J Hand Surg Glob Online",
   "year": 2026,
   "type": "Study",
   "theme": "Regional & surgical",
   "design": "Life cycle assessment comparing WALANT in a minor procedure room with GA in a main theatre, per case",
   "doi": "10.1016/j.jhsg.2026.101037",
   "url": null,
   "headline": "Paediatric trigger thumb release under WALANT in a procedure room had 81% lower modelled emissions than under general anaesthesia in theatre.",
   "key_numbers": [
    {
     "value": "81%",
     "label": "lower total emissions per case with WALANT"
    },
    {
     "value": "7.3 vs 39.3 kg",
     "label": "CO₂e per case, WALANT vs general anaesthesia"
    },
    {
     "value": "3.0 vs 28.8 kg",
     "label": "CO₂e per case from facility energy, WALANT vs general anaesthesia"
    }
   ],
   "key_learning": [
    "Most of the difference came from facility energy use, not from supplies or gases.",
    "Anaesthetic gases added 1,707 g CO₂e per GA case; sterilisation was 962 g CO₂e per case in both arms.",
    "The saving combines a change of setting (procedure room vs theatre) with a change of anaesthetic, so they cannot be separated.",
    "Authors cite their earlier work showing similar clinical results and lower cost for WALANT."
   ],
   "why_it_matters": "Shows that where a procedure is done can matter more than which agents are used, which is relevant to day-case lists and minor procedure rooms.",
   "try_this": "Ask whether minor procedures in your hospital could move to a procedure room under local anaesthesia.",
   "caveats": "Modelled single-hospital paediatric procedure with standardised quantities; excludes patient and staff travel; setting and anaesthetic effects are confounded.",
   "flags": [
    "regional"
   ]
  },
  {
   "id": "a30",
   "title": "Sustainability in the Operating Room: Reducing Our Impact on the Planet",
   "authors": "Gordon D",
   "source": "Anesthesiol Clin",
   "year": 2020,
   "type": "Review",
   "theme": "Theatre practice & waste",
   "design": "Narrative review with practical recommendations",
   "doi": "10.1016/j.anclin.2020.06.006",
   "url": null,
   "headline": "Anaesthetists can cut environmental impact through agent choice, low flows, less drug waste and fewer single-use devices without compromising care.",
   "key_numbers": [
    {
     "value": "~20 times",
     "label": "global warming impact of desflurane relative to sevoflurane"
    },
    {
     "value": "80%",
     "label": "of 2014 anaesthetic gas emissions (3 million tons CO₂e) from desflurane"
    },
    {
     "value": "2%",
     "label": "UK acute NHS carbon footprint from anaesthetic gases in 2012"
    }
   ],
   "key_learning": [
    "Choice of volatile agent has the biggest effect on an anaesthetic's carbon footprint; avoiding desflurane and nitrous oxide is a priority.",
    "Virtually all drugs drawn up from vials end up in the environment, so avoid drawing up what may not be used.",
    "Prefilled syringes, smaller paediatric vials and pharmacy splitting of vials under a sterile hood reduce waste for expensive drugs.",
    "Compare reusable and single-use devices using LCAs and local cost data, for example laryngoscopes."
   ],
   "why_it_matters": "A broad overview of practical anaesthetic waste measures, including vial splitting for costly drugs, that can be applied directly in UK theatres.",
   "try_this": "Ask pharmacy whether splitting vials of expensive drugs such as sugammadex is feasible for your lists.",
   "caveats": "2020 US narrative review; figures are dated and US-centred, and it has no systematic methods. Split syringes have shorter shelf lives.",
   "flags": []
  },
  {
   "id": "a31",
   "title": "Adding carbon to the equation: environmental outcomes in critical care research",
   "authors": "Ng-Kamstra JS",
   "source": "Br J Anaesth",
   "year": 2026,
   "type": "Editorial / opinion",
   "theme": "Measuring carbon",
   "design": "Editorial commenting on a modelled national-level analysis of oxygen targets in ventilated ICU patients",
   "doi": "10.1016/j.bja.2026.07.017",
   "url": null,
   "headline": "Carbon and cost belong alongside clinical outcomes in research, and many large savings need system-level action, not just clinician choices.",
   "key_numbers": [
    {
     "value": "516 kt",
     "label": "CO₂e a year, modelled global saving from conservative vs liberal ICU oxygen targets"
    },
    {
     "value": "up to 98%",
     "label": "reduction in nitrous oxide use with tanks rather than piped supply"
    },
    {
     "value": "2540 times",
     "label": "heat trapped by desflurane compared with CO₂"
    }
   ],
   "key_learning": [
    "The commented study modelled global carbon and cost savings of targeting saturations of 88-92% rather than 96% or more in ventilated adults.",
    "Life cycle analysis has four phases; clinicians should check the stated boundaries, assumptions and uncertainty before trusting a footprint figure.",
    "Where the lower-carbon option is cheaper and clinically equivalent, the decision is straightforward; trade-offs arise when better outcomes cost more carbon.",
    "Nitrous oxide loss from piped systems and desflurane use remain obvious anaesthetic targets, with IV agents preferable to switching volatiles.",
    "Individual choices are necessary but not sufficient; governance, procurement and estates decisions carry the larger share of change."
   ],
   "why_it_matters": "It gives theatre teams a framework for reading carbon claims critically and a reminder that sustainability committees and procurement, not just bedside choices, unlock most of the savings.",
   "try_this": "Ask for stated boundaries and assumptions whenever a carbon figure is used in a local business case.",
   "caveats": "Editorial opinion; the 516 kilotonne figure comes from the commented model, with clinical equivalence of oxygen targets assumed rather than established here.",
   "flags": []
  },
  {
   "id": "a32",
   "title": "How Europe's hospitals are detoxing baby care, and saving money doing it (Born Green Generation)",
   "authors": "Health Care Without Harm Europe",
   "source": "Born Green Generation briefing",
   "year": null,
   "type": "Report",
   "theme": "Theatre practice & waste",
   "design": "Project briefing: 12-month lower-plastic care programme in eight hospitals in France, UK and Denmark",
   "doi": null,
   "url": "https://noharm-europe.org/node/7440",
   "headline": "Eight hospitals cut single-use plastic in maternity and paediatric care and reported savings, though this is a project briefing, not a trial.",
   "key_numbers": [
    {
     "value": "131,000",
     "label": "plastic devices eliminated across eight hospitals in 12 months"
    },
    {
     "value": "7.6 tonnes",
     "label": "of plastic removed"
    },
    {
     "value": "€256k",
     "label": "cost savings, €6.4 per baby"
    }
   ],
   "key_learning": [
    "Frontline midwives and paediatric staff identified plastic-heavy processes, tested alternatives and embedded changes through new SOPs.",
    "Reusable metal clamp for skin cleansing removed 2,300 items and saved €19,310 annually, backed by infection prevention specialists.",
    "Replacing disposable bottles with glass and simplifying newborn hearing screening cut items and cost.",
    "The briefing links plastics to endocrine-disrupting chemical exposure and fossil fuel use; exposure risk claims are asserted here, not appraised."
   ],
   "why_it_matters": "Shows that clinician-led, SOP-backed plastic reduction with infection control input can save money; the approach transfers to theatre disposables, though this work is in maternity and paediatrics.",
   "try_this": "Involve infection prevention early when trialling a reusable alternative for a single-use theatre item.",
   "caveats": "Advocacy briefing from the organisation running the project; no methods, controls or carbon figures given, and not specific to operating theatres. Publication year not stated.",
   "flags": []
  },
  {
   "id": "a33",
   "title": "ESAIC executive bundle to reduce your carbon footprint (from the ESAIC consensus document on sustainability)",
   "authors": "Gonzalez-Pizarro P, et al. (ESAIC)",
   "source": "Eur J Anaesthesiol (supplementary executive bundle)",
   "year": 2024,
   "type": "Guideline / toolkit",
   "theme": "Theatre practice & waste",
   "design": "Two-page recommendation bundle across Scope 1, 2 and 3 emissions",
   "doi": "10.1097/EJA.0000000000001942",
   "url": null,
   "headline": "A concise checklist covering gases, energy and waste: prefer TIVA or regional, avoid desflurane, use minimal fresh gas flow, power down.",
   "key_numbers": [
    {
     "value": "< 0.5 lpm",
     "label": "suggested fresh gas flow during steady phase when safe and feasible"
    },
    {
     "value": "18-22 ºC",
     "label": "suggested theatre temperature range with hypothermia prevention"
    },
    {
     "value": "30% to 60%",
     "label": "recommended theatre relative humidity range"
    }
   ],
   "key_learning": [
    "Choose TIVA or regional anaesthesia when possible; if volatile, use the lowest-warming agent (sevoflurane before isoflurane before desflurane).",
    "Reserve desflurane and nitrous oxide for strict clinical need, and use the lowest practical fresh gas flow throughout.",
    "Vapour capture with minimal flow in air-oxygen is described as promising but still under-studied.",
    "Titrate agents to depth-of-anaesthesia monitoring; use 20 mL propofol ampoules and keep larger bottles for TIVA/TCI syringes.",
    "Empty ampoules and fluid bags are not biohazardous and can be recycled; prefilled syringes can cut preparation waste."
   ],
   "why_it_matters": "A short, practical list that maps onto existing UK theatre initiatives and is easy to turn into a briefing prompt or local policy.",
   "try_this": "Pick two bundle items, such as 20 mL propofol ampoules and ampoule recycling, and audit uptake locally.",
   "caveats": "Consensus-style bundle without cited evidence or quantified savings; some advice (scavenging off overnight, temperature) needs local safety and estates review. Date not stated.",
   "flags": [
    "regional"
   ]
  },
  {
   "id": "a34",
   "title": "GAP-PACK: Greener Anaesthesia & Perioperative Care - seven ready-to-implement actions for safe, sustainable operating theatres",
   "authors": "NIHR Global Health Research Unit on Global Surgery (University of Birmingham)",
   "source": "GAP-PACK",
   "year": 2026,
   "type": "Guideline / toolkit",
   "theme": "Theatre practice & waste",
   "design": "Implementation toolkit based on a global prioritisation survey of over 1,900 healthcare professionals in more than 70 countries",
   "doi": null,
   "url": "https://www.birmingham.ac.uk/news/2026/seven-everyday-changes-could-transform-surgerys-environmental-impact",
   "headline": "Seven low-cost actions reached over 70% agreement on feasibility, acceptability and affordability; the guide packages them for local rollout.",
   "key_numbers": [
    {
     "value": "over 1,900",
     "label": "healthcare professionals from more than 70 countries took part in prioritisation"
    },
    {
     "value": "over 70%",
     "label": "agreement across all domains for the seven strategies"
    },
    {
     "value": "one third",
     "label": "of a hospital's carbon footprint from surgery and anaesthesia"
    }
   ],
   "key_learning": [
    "Seven actions: local or regional anaesthesia, reusables, open only what you need, avoid unnecessary interventions, repair equipment, power down out of hours, better waste segregation.",
    "Each has good-practice points, common barriers, and measures such as proportion of eligible cases receiving RA/LA.",
    "Teams are advised to pick two or three actions, embed them in governance and SOPs, and measure baseline and 3-month change.",
    "Strategies were rated by feasibility and acceptability, not by measured carbon or cost benefit."
   ],
   "why_it_matters": "A ready structure for a departmental programme that avoids new technology or major investment and uses existing governance and green champions.",
   "try_this": "Choose two or three of the seven actions and complete the baseline survey with the whole theatre team.",
   "caveats": "Ratings reflect stakeholder opinion on feasibility, not measured environmental impact; effectiveness of the toolkit itself is not yet reported. Publication date not stated.",
   "flags": [
    "regional"
   ]
  },
  {
   "id": "a36",
   "title": "Green Surgery: Reducing the environmental impact of surgical care (recommendations chapter)",
   "authors": "UK Health Alliance on Climate Change, Brighton & Sussex Medical School, Centre for Sustainable Healthcare",
   "source": "UKHACC",
   "year": 2023,
   "type": "Report",
   "theme": "Theatre practice & waste",
   "design": "Consensus report; supplied file contains only the recommendations section (pp 94-99)",
   "doi": null,
   "url": "https://ukhealthalliance.org/sustainable-healthcare/green-surgery-report/",
   "headline": "Role-by-role recommendations for greener surgical care, including regional or intravenous options, lowest-carbon gases and decommissioning desflurane and piped nitrous oxide.",
   "key_numbers": [],
   "key_learning": [
    "Anaesthetic teams are asked to consider local, regional or intravenous techniques per patient, and to use the lowest-carbon inhaled agent with minimal fresh gas flow.",
    "Desflurane should be decommissioned, and centrally piped nitrous oxide replaced with portable cylinders or cracking technology.",
    "Open only what is needed and dispose of medicinally contaminated waste correctly to reduce pharmaceutical waste.",
    "Recommendations extend to procurement, estates, infection control and leaders, including a named champion with protected time and budget.",
    "Research gaps include comparing the environmental impact of different anaesthetic techniques."
   ],
   "why_it_matters": "A single reference showing what each group in a theatre department, including estates, pharmacy and IPC, is asked to do, useful when allocating sustainability actions.",
   "try_this": "Use the role lists to assign each recommendation to a named owner in the theatre sustainability plan.",
   "caveats": "Only the recommendations chapter was supplied, so evidence behind each recommendation and the publication year cannot be checked here; recommendations are consensus-based.",
   "flags": [
    "regional"
   ]
  },
  {
   "id": "a37",
   "title": "Intercollegiate Green Theatre Checklist: Compendium of Evidence v2.0",
   "authors": "Winter Beatty J, Robinson AV, et al. (Intercollegiate working group)",
   "source": "Royal College of Surgeons of Edinburgh / England and partner colleges",
   "year": 2024,
   "type": "Guideline / toolkit",
   "theme": "Theatre practice & waste",
   "design": "Checklist with referenced compendium of evidence, v2.0 (November 2024)",
   "doi": null,
   "url": "https://www.rcsed.ac.uk/professional-support-development-resources/environmental-sustainability-and-surgery/green-theatre-checklist",
   "headline": "A four-section theatre checklist, with evidence, that puts decommissioning piped nitrous oxide and powering down theatres among the biggest gains.",
   "key_numbers": [
    {
     "value": "150-170 kg CO₂e",
     "label": "estimated footprint of a typical single operation"
    },
    {
     "value": "4-5%",
     "label": "of total carbon emissions from health care globally"
    }
   ],
   "key_learning": [
    "Green rows mark actions possible on the day and suit the list brief; white rows need planning with estates, procurement and infection control.",
    "Reusables, not opening unneeded items and balanced anaesthetic technique are high-impact day-to-day changes.",
    "All trusts are urged to decommission centralised nitrous oxide delivery, substituting portable cylinders, as the single most effective measure.",
    "Volatile use is a small share of radiative forcing, so the compendium prioritises nitrous oxide, with low fresh gas flow, desflurane removal and TIVA as further steps.",
    "Waste segregation, repair and powering-off protocols with safety checks complete the checklist."
   ],
   "why_it_matters": "Endorsed by the main UK surgical and anaesthetic bodies, so it is the natural reference for local theatre sustainability policy and briefings.",
   "try_this": "Use the green rows of the checklist at the start-of-list brief for a month and review.",
   "caveats": "Consensus compendium of mixed-quality evidence, iterative and not systematic; many carbon figures are modelled and depend on local infrastructure.",
   "flags": [
    "regional"
   ]
  },
  {
   "id": "a38",
   "title": "Differences in national guidelines on sustainable anaesthesia",
   "authors": "Remels I, Rex S, Dewinter G",
   "source": "Best Pract Res Clin Anaesthesiol",
   "year": 2025,
   "type": "Review",
   "theme": "Theatre practice & waste",
   "design": "Narrative review comparing published sustainable-anaesthesia guidelines worldwide",
   "doi": "10.1016/j.bpa.2025.01.002",
   "url": null,
   "headline": "Sustainable anaesthesia guidance is plentiful in Western Europe and North America but sparse elsewhere, with common themes of gases, waste and energy.",
   "key_numbers": [
    {
     "value": "27",
     "label": "guidelines identified, three of them global"
    },
    {
     "value": "14",
     "label": "national guidelines in Europe including the UK"
    },
    {
     "value": "2016 to 2024",
     "label": "publication range, mostly 2022-2024"
    }
   ],
   "key_learning": [
    "Guidelines share themes: the 5Rs (reuse, reduce, recycle, rethink, research), drug selection, energy management and education.",
    "Practice points include avoiding desflurane and nitrous oxide, using low fresh gas flow and switching equipment off when idle.",
    "Availability tracks wealth, regulation and awareness; no guidelines were found for Asia and only limited ones for Africa and South America.",
    "The authors argue WFSA should lead standardised guidance and monitoring of implementation."
   ],
   "why_it_matters": "Puts UK guidance in international context and shows the recommendations are consistent across countries, which supports their use in local policy.",
   "try_this": null,
   "caveats": "Narrative search that may have missed guidelines; it compares recommendations and does not assess their quality or measured impact.",
   "flags": []
  },
  {
   "id": "a39",
   "title": "Measuring greenhouse gas emissions in health systems (discussion draft)",
   "authors": "Centre for Sustainable Medicine (NUS), Greener NHS (NHS England), WHO Environment, Climate Change and Health Department",
   "source": "WHO / Greener NHS / Centre for Sustainable Medicine",
   "year": 2025,
   "type": "Guideline / toolkit",
   "theme": "Measuring carbon",
   "design": "Discussion-draft technical guidance with five-stage maturity framework",
   "doi": null,
   "url": "https://www.who.int/publications/i/item/9789240118423",
   "headline": "Health systems need a common, standards-based way to measure their emissions, built up in stages, without delaying action to cut them.",
   "key_numbers": [
    {
     "value": "~5%",
     "label": "health sector share of global emissions"
    },
    {
     "value": "15–50%",
     "label": "activity data share of total emissions expected at Stage 4"
    },
    {
     "value": "5 stages",
     "label": "maturity framework, across six measurement dimensions"
    }
   ],
   "key_learning": [
    "Defines a health system footprint by organisational boundary, operational boundary and base year; expenditure is the most practical way to set the organisational boundary.",
    "Default operational scope covers all greenhouse gases across Scopes 1-3, with anaesthetic gases (desflurane, sevoflurane, isoflurane) named explicitly for inclusion at Stage 4.",
    "Measurement should not delay action; proven decarbonisation measures can be implemented while measurement systems are still being developed.",
    "High-emitting, high-ambition systems are expected to reach Stage 4 (systemisation) well before 2030, via 10 milestones including regular, mandatory data collection and annual publication."
   ],
   "why_it_matters": "Trust and national carbon figures depend on these methods. Knowing how footprints are bounded helps theatre teams judge what local anaesthetic-gas and waste data will, and will not, show.",
   "try_this": null,
   "caveats": "A discussion draft for whole health systems, not theatres; it contains no anaesthesia-specific findings and its recommendations may change before final publication.",
   "flags": []
  },
  {
   "id": "a40",
   "title": "Single use airway devices: Harms and solutions",
   "authors": "Dalton J, Newton R, Bhutta M",
   "source": "Anaesthesia News (Association of Anaesthetists)",
   "year": 2023,
   "type": "Editorial / opinion",
   "theme": "Theatre practice & waste",
   "design": "Opinion article with narrative evidence summary",
   "doi": null,
   "url": "https://anaesthetists.org/Guidelines-and-publications/Publications/Anaesthesia-News-magazine/Anaesthesia-News-Special-Collections/Single-use-airway-devices-Harms-and-solutions",
   "headline": "Reusable airway devices are likely lower in carbon and cost than single-use equivalents, and the infection-risk case for single use is weak.",
   "key_numbers": [
    {
     "value": "32.3 million",
     "label": "airway devices procured and disposed of annually by NHS England, £56.9m"
    },
    {
     "value": "11.3 kg CO₂e",
     "label": "lifecycle footprint of 40 single-use SGDs, 1.5 times a reusable device used 40 times"
    },
    {
     "value": "£4.9m per annum",
     "label": "extrapolated NHS saving if reusable laryngoscope blades replaced single use"
    }
   ],
   "key_learning": [
    "Most UK airway devices are single use, partly following the vCJD scare; 95% (21/22) of surveyed hospitals used single-use laryngoscope blades.",
    "The authors argue vCJD has never knowingly been transmitted by airway devices and that evidence single-use devices reduce nosocomial infection is lacking.",
    "No study has compared infection rates between reusable and disposable laryngoscopes; contaminated blades have been linked to outbreaks, so reliable decontamination is essential.",
    "Single-use plastic laryngoscope handles are reported at up to 18 times the carbon footprint of reusable steel ones.",
    "Calls for research into reusable device design and decontamination, and for policy based on evidence rather than precaution alone."
   ],
   "why_it_matters": "Airway devices are a large, visible source of theatre plastic waste. The article gives a UK-relevant argument for questioning default single-use procurement, provided sterile services can reprocess safely.",
   "try_this": "Ask procurement and sterile services whether reusable laryngoscope blades or handles could be reintroduced with validated reprocessing.",
   "caveats": "Opinion piece by authors advocating reuse; cited carbon and cost figures come from a few studies, some unpublished or modelled, and the 2023 date is inferred from the reference access date.",
   "flags": [
    "airway"
   ]
  },
  {
   "id": "a41",
   "title": "Sustainable Anaesthetics: Greener Gas, Better Care",
   "authors": "Vinther M",
   "source": "Centre for Sustainable Healthcare",
   "year": 2026,
   "type": "Report",
   "theme": "Theatre practice & waste",
   "design": "Web article with four NHS case studies",
   "doi": null,
   "url": "https://sustainablehealthcare.org.uk/greener-gas-better-care/",
   "headline": "Anaesthetic teams can cut carbon and cost across pre-op, gases, energy and waste, with NHS examples of each.",
   "key_numbers": [
    {
     "value": "2.5 t",
     "label": "CO₂e a year saved by dropping a second group and save (250 cases a year)"
    },
    {
     "value": "100,547 kWh",
     "label": "estimated yearly electricity saving from switching off equipment in two theatres"
    },
    {
     "value": "948.48 kg CO₂e",
     "label": "estimated yearly saving from streamlining anaesthetic procedure packs"
    }
   ],
   "key_learning": [
    "Anaesthesia is described as roughly 2% of NHS emissions, mainly from volatile agents; desflurane has by far the largest footprint.",
    "TIVA has lower greenhouse gas emissions than inhaled gases but still has plastic and drug-waste footprints; full life-cycle comparisons are insufficient to rank techniques.",
    "Reconsider whether general anaesthesia is needed: Imperial reported inguinal hernia repair under local anaesthesia, with lower carbon, cost and complication risk.",
    "Switching off air handling units and scavenging pumps, monitors and computers when theatres are idle was estimated to save energy at Hampshire Hospitals.",
    "Auditing procedure packs identified items that could be omitted, such as the epidural gallipot."
   ],
   "why_it_matters": "Gives short, replicable NHS examples that a theatre team can copy, using SusQI methods, without needing new equipment.",
   "try_this": "Audit one pack or checklist used in your theatres and remove items rarely used.",
   "caveats": "Educational web article with estimated, locally reported savings from single trusts; not peer reviewed and methods are not described.",
   "flags": [
    "regional"
   ]
  },
  {
   "id": "a43",
   "title": "Increasing the environmental sustainability of operating rooms in Canada: an evidence-informed guideline for policy",
   "authors": "Goldman J, Pearsall EA, Liu K, et al.",
   "source": "CMAJ",
   "year": 2026,
   "type": "Guideline / toolkit",
   "theme": "Theatre practice & waste",
   "design": "Consensus guideline from 24 rapid reviews and modified Delphi",
   "doi": "10.1503/cmaj.251192",
   "url": null,
   "headline": "A Canadian guideline gives 21 graded recommendations to reduce, reuse, recycle and rethink operating room practice, including advice on anaesthetic gases.",
   "key_numbers": [
    {
     "value": "21",
     "label": "recommendations, grouped as reduce, reuse, recycle and rethink"
    },
    {
     "value": "6 times",
     "label": "energy use per square metre in ORs compared with the rest of the hospital"
    },
    {
     "value": "≤ 1 L/min",
     "label": "recommended minimum fresh gas flow"
    }
   ],
   "key_learning": [
    "Strong recommendations include not using desflurane, avoiding nitrous oxide, and decommissioning piped nitrous oxide in favour of portable canisters.",
    "Switching off lights and equipment out of hours, and correct waste segregation, are strong recommendations for planet, profit and people.",
    "HVAC is cited as 90% to 99% of OR energy use despite about 60% occupancy.",
    "Alcohol hand rub instead of traditional scrub, and non-inhalational anaesthesia, are for consideration only, with limited direct evidence.",
    "Developed with a custom grading matrix across planet, profit and people; study quality was not assessed."
   ],
   "why_it_matters": "A recent, nationally endorsed guideline from a comparable health system; useful to support local business cases and prioritise theatre interventions.",
   "try_this": "Compare your theatre's practice against the strong recommendations and pick one gap for a QI project.",
   "caveats": "Canadian context; evidence mostly quality improvement and audits, evidence quality was not graded, and many recommendations have no profit or people evidence.",
   "flags": []
  },
  {
   "id": "a44",
   "title": "\"Rub don't scrub\" step-by-step guide: RCS Green Theatre Checklist e-QIP, reducing water consumption in hand decontamination",
   "authors": "Vaughan Robinson A, Winter Beatty J",
   "source": "RCS Green Theatre Checklist e-QIP",
   "year": null,
   "type": "Guideline / toolkit",
   "theme": "Theatre practice & waste",
   "design": "Quality improvement project toolkit (audit method and templates)",
   "doi": null,
   "url": "https://rcsed.ac.uk/media/hg2lc1pv/eqip-toolkit-rub-dont-scrub-information-leaflet.pdf",
   "headline": "A how-to guide for auditing and reducing water use in theatres by swapping repeat surgical scrubs for alcohol hand rub.",
   "key_numbers": [
    {
     "value": "18-21 litres",
     "label": "water per scrub, per staff member"
    },
    {
     "value": "8.4 kg",
     "label": "CO₂e per m³ of 41 °C water from a gas-heated system"
    },
    {
     "value": "3-minute",
     "label": "duration of the initial formal scrub"
    }
   ],
   "key_learning": [
    "WHO and NICE advise one formal scrub first, then alcohol-based hand rub for later cases unless hands are visibly soiled.",
    "The guide reports no difference in surgical site infection between rub and scrub, and some studies suggest better results with rub.",
    "Run a baseline audit, address barriers (education, stock, sensor sinks), then re-audit and calculate carbon and cost savings.",
    "Templates calculate water use, or carbon and cost with the advanced version; carbon for antiseptics is not included."
   ],
   "why_it_matters": "A ready-made project that any theatre team or trainee can run, reducing water and energy use with no clinical downside according to the guide.",
   "try_this": "Audit hand decontamination for five days, then put alcohol rub and signage at sinks.",
   "caveats": "A toolkit, not a study; the background claims are cited to other sources and the guide's carbon figures are conservative estimates. Publication date not printed.",
   "flags": []
  },
  {
   "id": "a45",
   "title": "The 2025 state of the climate report: a planet on the brink",
   "authors": "Ripple WJ, Wolf C, Mann ME, et al.",
   "source": "BioScience",
   "year": 2025,
   "type": "Report",
   "theme": "Climate, health & communication",
   "design": "Annual review of planetary vital signs (our summary drawn from a CPD slide summary of the paper)",
   "doi": "10.1093/biosci/biaf149",
   "url": null,
   "headline": "A CPD slide deck summarising record climate indicators and what they mean for health services, staff and communities.",
   "key_numbers": [
    {
     "value": "1.55°C",
     "label": "2024 mean global surface temperature above pre-industrial levels, a record"
    },
    {
     "value": "22 of 34",
     "label": "planetary vital sign indicators at record extremes"
    }
   ],
   "key_learning": [
    "Fossil fuel energy consumption reached an all-time high in 2024, rising 1.5% despite a 16.4% expansion in solar and wind.",
    "Extreme weather is a health-service risk: surge demand, facility damage from power and water failures, supply chain disruption and staff burnout.",
    "Staff are exposed to heat strain, wildfire smoke and psychological strain, and need training to recognise heat-related and other climate-sensitive illness.",
    "The deck says low-income communities bear disproportionate climate morbidity despite contributing least to emissions."
   ],
   "why_it_matters": "Gives a concise health-focused summary of climate trends, useful context for why the department prioritises resilience and emissions reduction.",
   "try_this": null,
   "caveats": "Summarised from a secondary CPD slide deck of the paper rather than the paper itself; check figures against the original before quoting.",
   "flags": []
  },
  {
   "id": "a46",
   "title": "A Well-Adapted UK – the Fourth Independent Assessment of UK Climate Risk (CCRA4-IA)",
   "authors": "Climate Change Committee (Adaptation Committee)",
   "source": "Climate Change Committee",
   "year": 2026,
   "type": "Report",
   "theme": "Climate, health & communication",
   "design": "Statutory independent climate risk assessment (554 pp) with modelled projections to 2050 at 2°C global warming; health chapter plus supporting cost-benefit modelling",
   "doi": null,
   "url": "https://www.theccc.org.uk/publication/a-well-adapted-uk/",
   "headline": "Heat is the UK's deadliest climate health threat, and hospital buildings need cooling and flood protection by 2035.",
   "key_numbers": [
    {
     "value": "3,000–10,000",
     "label": "excess heat-related deaths per year by 2050, versus 1,400–3,000 today (no extra adaptation)"
    },
    {
     "value": "26% to 32%",
     "label": "hospitals at risk of flooding, now versus the 2050s"
    },
    {
     "value": "500,000",
     "label": "staff absences per year from excess heat, rising to 1.1–2.0 million in the 2050s"
    }
   ],
   "key_learning": [
    "Heat-related hospital attendances and emergency admissions could roughly triple by 2050 without further adaptation, with impacts concentrated in London.",
    "Proposed national target: by 2035 all healthcare buildings keep safe, appropriate temperatures and sit at under 1% annual flood risk.",
    "Cheap passive measures (external shading, blinds, night ventilation) are cost-effective soon; London and the south-east will need active cooling, ideally via heat pumps at replacement.",
    "Flood resilience advice for hospitals includes building redundancy for critical areas such as theatres, labs and IT, and moving essential equipment out of basements.",
    "Heat and flood business continuity plans, staff training and PPE or break adaptations are lower-cost operational measures that reduce disruption."
   ],
   "why_it_matters": "This is the official UK risk assessment and it names theatres among critical areas needing flood redundancy. It supports business cases linking sustainability, estate resilience and heat management for staff and patients.",
   "try_this": "Ask estates whether theatre and recovery temperatures are monitored, and whether theatres are covered by the hospital's heat and flood adaptation plans.",
   "caveats": "Modelled projections assuming no change in population or adaptation, with wide ranges; theatre-specific evidence is minimal and the health chapter is national, not hospital-level.",
   "flags": []
  },
  {
   "id": "a47",
   "title": "Talk like a human: Lessons on how to communicate climate change",
   "authors": "Potential Energy Coalition",
   "source": "Potential Energy Coalition",
   "year": null,
   "type": "Communication guide",
   "theme": "Climate, health & communication",
   "design": "Message-testing-based communication guide (eight principles)",
   "doi": null,
   "url": "https://potentialenergycoalition.org",
   "headline": "Plain, local, people-centred, pollution-focused language works better than technical climate jargon, based on the authors' message testing.",
   "key_numbers": [
    {
     "value": "5:1",
     "label": "\"Save Florida\" beat \"Get to Net Zero by 2040\""
    },
    {
     "value": "4x",
     "label": "uplift often seen for a credible messenger's message"
    },
    {
     "value": "4",
     "label": "global studies, sample over 50,000 in 12 countries"
    }
   ],
   "key_learning": [
    "Avoid jargon such as net zero, decarbonisation and carbon footprint; use words like pollution, overheating and extreme weather.",
    "Avoid exaggeration; crisis framing works better for already-alarmed audiences and can reduce support among others.",
    "Keep it local and human: messages with a human face outperformed other messages in their testing.",
    "Time targets such as net zero by 2040 or 2050 drew similar support, suggesting people do not grasp them.",
    "Doctors, scientists and farmers are among trusted messengers; politicians are not."
   ],
   "why_it_matters": "Theatre sustainability messages often use carbon jargon. Doctors are named as trusted messengers, so how clinicians frame the case matters.",
   "try_this": "Rewrite one poster or email replacing carbon jargon with local, concrete benefits such as cost, air quality or patient safety.",
   "caveats": "Produced by an advocacy organisation, mostly US audiences, with testing methods and effect sizes not published here; results may not transfer to UK clinicians.",
   "flags": []
  },
  {
   "id": "a48",
   "title": "An introduction to talking climate",
   "authors": "ADEPT with Yorkshire & Humber Climate Commission",
   "source": "ADEPT (Association of Directors of Environment, Economy, Planning and Transport)",
   "year": 2026,
   "type": "Communication guide",
   "theme": "Climate, health & communication",
   "design": "Practical communication guide drawing on Britain Talks Climate and Nature 2025 (Climate Outreach)",
   "doi": null,
   "url": "https://adeptnet.org.uk/sites/default/files/media/2026-03/CC%20Comms%20Guide_FINAL_March2026.pdf",
   "headline": "UK-focused guidance: explain simply, focus on local benefits and progress, and avoid assuming opposition that survey data suggest is smaller than people think.",
   "key_numbers": [
    {
     "value": "74%",
     "label": "of over 7,000 surveyed feel climate is important (Sept 2025 poll)"
    },
    {
     "value": "20%",
     "label": "amount UK residents underestimate others' concern about climate change"
    },
    {
     "value": "4%",
     "label": "of those polled denied that climate change is real"
    }
   ],
   "key_learning": [
    "Avoid technical jargon and over-reliance on statistics; use tangible examples and stories, and avoid net zero as shorthand.",
    "Lead with benefits people can see: cleaner air, better public transport, fitness, healthier diets and lower bills.",
    "A perception gap exists: most people support action but wrongly assume others do not, so avoid overstating opposition.",
    "Tell a better story rather than rebutting false information, and use credible, empathetic messengers.",
    "Tailor messages to audience; the guide is written for local authority place teams, but principles apply to professional networks."
   ],
   "why_it_matters": "UK-specific evidence on framing suits NHS staff communications, where health and cost benefits are likely to resonate more than net zero targets.",
   "try_this": "Lead theatre sustainability updates with patient, staff and cost benefits and avoid abstract carbon targets.",
   "caveats": "A secondary guide adapting a national survey; some findings apply to local authority audiences and have not been tested with healthcare staff.",
   "flags": []
  },
  {
   "id": "a49",
   "title": "Life cycle greenhouse gas emissions of anesthetic drugs",
   "authors": "Sherman J, Le C, Lamers V, Eckelman M",
   "source": "Anesth Analg",
   "year": 2012,
   "type": "Study",
   "theme": "Anaesthetic gases",
   "design": "Cradle-to-grave life cycle assessment of five anaesthetic drugs (sevoflurane, desflurane, isoflurane, nitrous oxide, propofol), expressed per MAC-hour",
   "doi": "10.1213/ANE.0b013e31824f6940",
   "url": null,
   "headline": "Desflurane had by far the biggest life cycle climate impact of the inhaled agents, while propofol's was thousands of times smaller.",
   "key_numbers": [
    {
     "value": "15× / 20×",
     "label": "desflurane's impact vs isoflurane / sevoflurane per MAC-hour in oxygen/air"
    },
    {
     "value": "~4 orders",
     "label": "of magnitude lower: propofol's impact compared with desflurane or nitrous oxide"
    }
   ],
   "key_learning": [
    "For all the inhaled drugs, the impact is dominated by waste gas vented to the atmosphere, not by manufacture.",
    "Impacts rise significantly for every agent when given with nitrous oxide.",
    "Propofol's small impact comes mainly from the electricity used by the syringe pump.",
    "The authors suggest restricting desflurane and nitrous oxide, avoiding unnecessarily high fresh gas flows and considering waste gas capture."
   ],
   "why_it_matters": "This is the classic reference behind many of the gas messages on this site. It shows why the biggest wins are removing desflurane and nitrous oxide and turning the flow down.",
   "try_this": "Use it as the source when explaining to colleagues why gas choice and flow matter more than almost any other theatre habit.",
   "caveats": "Published in 2012 and based on the data then available; later work refines individual figures, but the ranking of the agents has held up. Impacts are per MAC-hour, not per operation.",
   "flags": []
  },
  {
   "id": "a50",
   "title": "The impact of surgery on global climate: a carbon footprinting study of operating theatres in three health systems",
   "authors": "MacNeill AJ, Lillywhite R, Brown CJ",
   "source": "Lancet Planet Health",
   "year": 2017,
   "type": "Study",
   "theme": "Measuring carbon",
   "design": "Carbon footprinting of surgical suites at three academic hospitals (Canada, USA, UK) over one year (2011), using primary activity data",
   "doi": "10.1016/S2542-5196(17)30162-6",
   "url": null,
   "headline": "Anaesthetic gases and energy were the largest sources of theatre emissions, and theatres used three to six times more energy per area than the hospital as a whole.",
   "key_numbers": [
    {
     "value": "146–232 kg",
     "label": "CO₂e per operation across the three hospitals"
    },
    {
     "value": "3–6×",
     "label": "theatre energy intensity compared with the whole hospital"
    },
    {
     "value": "10-fold",
     "label": "difference in anaesthetic gas emissions between hospitals, linked to desflurane use"
    }
   ],
   "key_learning": [
    "Annual footprints of the surgical suites ranged from about 3.2 to 5.2 million kg CO₂e.",
    "Heating, ventilation and air conditioning drove the high energy intensity.",
    "The authors estimate the carbon footprint of surgery across the three countries at 9.7 million tonnes CO₂e a year.",
    "Avoiding desflurane and using occupancy-based ventilation were suggested as ways to cut emissions without compromising safety."
   ],
   "why_it_matters": "One of the most cited papers on theatre carbon. It supports both the gas message and the \"switch it off when not in use\" message for ventilation.",
   "try_this": "Ask estates whether theatre ventilation can be set back when theatres are unoccupied.",
   "caveats": "Data are from 2011 at three large academic hospitals, so current figures will differ. The 3–6× figure refers to energy per unit area, not carbon.",
   "flags": []
  },
  {
   "id": "a51",
   "title": "Health care's response to climate change: a carbon footprint assessment of the NHS in England",
   "authors": "Tennison I, Roschnik S, Ashby B, et al.",
   "source": "Lancet Planet Health",
   "year": 2021,
   "type": "Study",
   "theme": "Measuring carbon",
   "design": "Hybrid top-down and bottom-up emissions model for NHS England, Scopes 1, 2 and 3 plus patient and visitor travel, 1990–2019",
   "doi": "10.1016/S2542-5196(20)30271-0",
   "url": null,
   "headline": "The NHS in England emitted about 25 megatonnes of CO₂e in 2019, and most of it came from the supply chain rather than from the care itself.",
   "key_numbers": [
    {
     "value": "25 Mt",
     "label": "CO₂e from the NHS in England in 2019"
    },
    {
     "value": "62%",
     "label": "of the footprint came from the supply chain"
    },
    {
     "value": "24%",
     "label": "from the direct delivery of care"
    },
    {
     "value": "-64%",
     "label": "fall in emissions per inpatient admission since 1990"
    }
   ],
   "key_learning": [
    "Total emissions fell 26% between 1990 and 2019.",
    "Staff commuting plus patient and visitor travel made up about 10%, and commissioned private services about 4%.",
    "The size of the supply chain share is why what we buy and throw away matters."
   ],
   "why_it_matters": "It explains why theatre sustainability is about consumables, drugs and procurement as well as gases and energy.",
   "try_this": "Use the 62% figure to open a conversation about single-use items and what is really needed in each pack.",
   "caveats": "Covers NHS England for 2019, before later changes; the hybrid model combines estimates with measured data, and the authors note it is a national picture rather than a guide to one theatre.",
   "flags": []
  },
  {
   "id": "a52",
   "title": "The 2025 report of the Lancet Countdown on health and climate change: climate change action offers a lifeline",
   "authors": "Romanello M, Walawender M, Hsu S-C, et al.",
   "source": "Lancet",
   "year": 2025,
   "type": "Report",
   "theme": "Climate, health & communication",
   "design": "Annual global indicator report, tracking 20 indicators of health threats and responses. Figures here are taken from the WHO summary of the report, as no abstract is available in PubMed",
   "doi": "10.1016/S0140-6736(25)01919-1",
   "url": "https://www.who.int/news/item/29-10-2025-climate-inaction-is-claiming-millions-of-lives-every-year--warns-new-lancet-countdown-report",
   "headline": "The annual global health and climate report concludes that climate inaction is already costing lives, and that climate action offers major health benefits.",
   "key_numbers": [
    {
     "value": "546,000",
     "label": "heat-related deaths a year on average (WHO summary)"
    },
    {
     "value": "+23%",
     "label": "rise in heat-related mortality since the 1990s"
    },
    {
     "value": "12 of 20",
     "label": "key indicators of health threats at record levels"
    }
   ],
   "key_learning": [
    "Governments spent US$956 billion on net fossil fuel subsidies in 2023.",
    "About 160,000 premature deaths a year were avoided from 2010 to 2022 through reduced coal-derived outdoor air pollution.",
    "The central message is that the climate crisis is a health crisis, and that acting on it improves health."
   ],
   "why_it_matters": "The most authoritative yearly summary to quote when asked why healthcare staff should care, and a good match for the Why bother page.",
   "try_this": "Check the full report before quoting any figure on the Why bother page, and refresh the numbers each year.",
   "caveats": "Numbers above are from the WHO summary rather than the full report, and the report is global, not UK-specific.",
   "flags": []
  },
  {
   "id": "a53",
   "title": "Minimising the usage of desflurane only by education and removal of the vaporisers: a before-and-after trial",
   "authors": "Lehmann F, Mader J, Koch C, et al.",
   "source": "BMC Anesthesiol",
   "year": 2025,
   "type": "Study",
   "theme": "Anaesthetic gases",
   "design": "Prospective before-and-after trial in a German university hospital of about 1,250 beds, 12 months (2021–22) compared with earlier years",
   "doi": "10.1186/s12871-025-02982-7",
   "url": null,
   "headline": "Taking desflurane vaporisers off machines and teaching staff cut volatile anaesthetic emissions per procedure by 86% in a year, without banning the drug.",
   "key_numbers": [
    {
     "value": "-86%",
     "label": "CO₂e per procedure from volatile anaesthetics, compared with the year before"
    },
    {
     "value": "-52.1%",
     "label": "fall already seen in the year before the intervention"
    },
    {
     "value": "€14,549",
     "label": "fall in hypnotic drug costs"
    }
   ],
   "key_learning": [
    "The two steps were removing the desflurane vaporisers and educating staff about the climate impact of volatile anaesthetics.",
    "Use was not formally restricted.",
    "There was no significant change in sevoflurane or propofol use.",
    "Extubation time did not change significantly."
   ],
   "why_it_matters": "Shows that education plus making the high-impact option harder to reach can work fast and cheaply, a useful model for nitrous oxide or high-flow habits.",
   "try_this": "Ask whether a default or a removal, rather than a rule, could shift one habit in your theatres.",
   "caveats": "Single hospital, before-and-after design with no control group, and part of the fall was already under way before the intervention.",
   "flags": []
  },
  {
   "id": "a54",
   "title": "Leading anaesthetic organisations call for the removal of pipeline nitrous oxide in the UK and Ireland",
   "authors": "Royal College of Anaesthetists, Association of Anaesthetists, College of Anaesthesiologists of Ireland, OAA and APAGBI",
   "source": "Joint consensus statement (RCoA)",
   "year": null,
   "type": "Guideline / toolkit",
   "theme": "Nitrous oxide",
   "design": "Joint consensus statement from five UK and Irish anaesthetic bodies. The page does not give a date",
   "doi": null,
   "url": "https://rcoa.ac.uk/news/leading-anaesthetic-organisations-call-removal-pipeline-nitrous-oxide-uk-ireland",
   "headline": "UK and Irish anaesthetic bodies recommend decommissioning pipeline nitrous oxide manifolds, finishing by the end of the 2026/27 financial year.",
   "key_numbers": [
    {
     "value": "80–100%",
     "label": "of nitrous oxide leaks out of most manifolds before reaching the point of delivery"
    },
    {
     "value": "2026/27",
     "label": "end of the financial year by which the transition should be complete"
    },
    {
     "value": "100+ years",
     "label": "atmospheric lifetime of nitrous oxide"
    }
   ],
   "key_learning": [
    "The recommendation covers pipeline pure nitrous oxide only.",
    "Entonox (the 50:50 nitrous oxide and oxygen mix) is not affected and stays in use, including for labour.",
    "Point-of-use cylinders remain available where they help patient care."
   ],
   "why_it_matters": "This is the national position behind our nitrous oxide roadmap actions, and it explains why Entonox is treated as a separate question.",
   "try_this": "Check your manifold status against the 2026/27 timeline and keep Entonox out of the same conversation.",
   "caveats": "A consensus statement, not a trial. The page gives no date, so check the current wording at the link.",
   "flags": []
  },
  {
   "id": "a55",
   "title": "Volatile anaesthetic gas capture technologies: recommendation",
   "authors": "Scottish Health Technologies Group",
   "source": "Healthcare Improvement Scotland (SHTG)",
   "year": 2024,
   "type": "Report",
   "theme": "Anaesthetic gases",
   "design": "Health technology assessment advice requested by the Scottish Government, reviewing four small studies, unpublished life cycle data and a staff survey",
   "doi": null,
   "url": "https://shtg.scot/media/2470/20240529-vct-recommendation-v10.pdf",
   "headline": "Scotland's HTA body found insufficient evidence to buy or install volatile gas capture technology, mainly because real-world capture rates look low.",
   "key_numbers": [
    {
     "value": "25%",
     "label": "capture in a German patient study with desflurane (n=80)"
    },
    {
     "value": "51%",
     "label": "capture in a UK patient study (n=50)"
    },
    {
     "value": "~94–95%",
     "label": "in bench studies, which measure lab conditions not clinical use"
    }
   ],
   "key_learning": [
    "The four studies were small, preliminary and published as letters that were not peer reviewed.",
    "The authors note no established UK route exists for recycling captured gases.",
    "Emissions have already fallen with desflurane withdrawal, which reduces the extra benefit capture could add.",
    "No economic evaluations were found and cost-effectiveness could not be assessed."
   ],
   "why_it_matters": "A reminder to be cautious before investing in capture kit. Reducing gas use at source is better evidenced than capturing it afterwards.",
   "try_this": "Put flow reduction and agent choice ahead of capture technology in any business case.",
   "caveats": "May 2024 advice; new evidence may have emerged since. It is a Scottish recommendation, not UK-wide policy.",
   "flags": []
  },
  {
   "id": "a56",
   "title": "Environmental impact of single-use, reusable, and mixed trocar systems used for laparoscopic cholecystectomies",
   "authors": "Boberg L, Singh J, Montgomery A, Bentzer P",
   "source": "PLOS One",
   "year": 2022,
   "type": "Study",
   "theme": "Theatre practice & waste",
   "design": "Life cycle assessment and life cycle costing at three hospitals in southern Sweden; functional unit 500 procedures, with Monte Carlo simulation",
   "doi": "10.1371/journal.pone.0271601",
   "url": null,
   "headline": "For laparoscopic cholecystectomy, single-use trocars had a far larger climate impact than reusable ones and cost more than twice as much.",
   "key_numbers": [
    {
     "value": "+379%",
     "label": "climate change impact of single-use compared with reusable trocars"
    },
    {
     "value": "446 kg",
     "label": "CO₂e difference per 500 procedures"
    },
    {
     "value": "€37,600 vs €17,360",
     "label": "life cycle cost of single-use vs reusable systems"
    }
   ],
   "key_learning": [
    "The mixed system had a similar impact to single-use.",
    "Climate and human health results held up in sensitivity analyses.",
    "Resource use and ecosystem results were sensitive to how full the sterilisation machines were and to the number of reuses."
   ],
   "why_it_matters": "A strong, peer-reviewed example that reusable theatre kit can be better for both climate and cost, as long as sterilisation is used efficiently.",
   "try_this": "Ask central sterile services what machine fill and reuse numbers would make a reusable option pay off for your commonest single-use item.",
   "caveats": "Swedish electricity and hospital set-up; a different energy mix or low reuse numbers could change the ecosystem results.",
   "flags": []
  },
  {
   "id": "a57",
   "title": "Surgical tray leaning: carbon, efficiency and cost-savings in MAKO robotic-assisted total knee arthroplasty",
   "authors": "Al-Abbasi G, Brennan C, Ohly N, Gee C",
   "source": "Ann R Coll Surg Engl",
   "year": 2025,
   "type": "QI project",
   "theme": "Theatre practice & waste",
   "design": "Quality improvement project: surgeon consensus on redundant instruments, new lean trays, carbon and cost savings calculated over five months",
   "doi": "10.1308/rcsann.2024.0114",
   "url": null,
   "headline": "Removing instruments that were never needed cut one tray per case, saving carbon and money and making counting easier.",
   "key_numbers": [
    {
     "value": "36 of 152",
     "label": "instruments removed per case"
    },
    {
     "value": "220.85 kg",
     "label": "CO₂e saved in five months (115 fewer trays reprocessed)"
    },
    {
     "value": "~£5,750",
     "label": "saved in five months"
    }
   ],
   "key_learning": [
    "Savings came from less sterilisation (176 kg CO₂e) and fewer tray wraps (44.85 kg CO₂e).",
    "Staff reported quicker counts, more space and an easier learning curve for new staff.",
    "Surgeons agreed by consensus which instruments were redundant."
   ],
   "why_it_matters": "A clear model for our lean pack work: ask the team what is never used, remove it, and measure what you save.",
   "try_this": "Run the anonymous pack-item form for one specialty and bring the results to the surgical team.",
   "caveats": "A single-site QI project in robotic knee surgery, with savings calculated rather than measured and only five months of data.",
   "flags": []
  },
  {
   "id": "a58",
   "title": "Optimising paracetamol prescribing for safer, greener, and cost-effective care: lessons from an ongoing emergency department quality improvement project",
   "authors": "Lakshmanan V, Rosser M",
   "source": "Cureus",
   "year": 2025,
   "type": "QI project",
   "theme": "Theatre practice & waste",
   "design": "Ongoing multi-cycle QI project in an emergency department (Royal Preston Hospital), audits from December 2022 to March 2025",
   "doi": "10.7759/cureus.92108",
   "url": null,
   "headline": "Teaching alone did not reduce IV paracetamol prescribing, so the project moved to prompts and feedback.",
   "key_numbers": [
    {
     "value": "~38%",
     "label": "of 1 g paracetamol doses were IV at baseline"
    },
    {
     "value": "35–40%",
     "label": "IV share still seen after teaching, through to 2025"
    }
   ],
   "key_learning": [
    "IV and oral paracetamol give similar pain relief, but IV costs more and has a carbon footprint several times higher.",
    "Informal teaching sessions did not produce a significant reduction.",
    "A structured approach with formal teaching, visual prompts and regular feedback was then adopted."
   ],
   "why_it_matters": "The lesson for theatres: education on its own does not change habits, so build the change into defaults, order sets and feedback.",
   "try_this": "Where IV paracetamol is used, check whether the order set or pathway defaults to oral for patients who can swallow.",
   "caveats": "An ongoing emergency department project, not theatre, and it reports process rather than final outcomes.",
   "flags": [
    "pain"
   ]
  },
  {
   "id": "a59",
   "title": "Environmental effect of air versus gas tamponade in the management of rhegmatogenous retinal detachment VR surgery: a multicentre study of 3,239 patients",
   "authors": "Moussa G, Andreatta W, Ch'ng SW, et al.",
   "source": "PLOS One",
   "year": 2022,
   "type": "Study",
   "theme": "Theatre practice & waste",
   "design": "Retrospective multicentre comparison of three UK eye centres, 3,239 procedures using intraocular gases",
   "doi": "10.1371/journal.pone.0263009",
   "url": null,
   "headline": "Using air instead of fluorinated gas when clinically suitable, and single-use small canisters, sharply reduced the carbon emissions of retinal surgery.",
   "key_numbers": [
    {
     "value": "-47.0% / -41.1%",
     "label": "emissions at the centre using air tamponade vs the two others"
    },
    {
     "value": "1.9 kg",
     "label": "mean CO₂e per patient at that centre, vs 115.9 kg and 7.9 kg elsewhere"
    }
   ],
   "key_learning": [
    "The centre that used air in 70% of repairs avoided the most damaging gas, SF6.",
    "Much of the difference between centres came from large multi-use cylinders versus small single-use canisters.",
    "The authors call for further work on the best option without compromising patient outcomes."
   ],
   "why_it_matters": "A reminder that theatre gases include more than anaesthetic gases, and that a gas many specialties use may have a lower-carbon alternative.",
   "try_this": "Ask any specialty using fluorinated gases whether a lower-impact option or smaller cylinder size is possible.",
   "caveats": "Retrospective and eye-surgery specific; clinical choice always comes first.",
   "flags": []
  },
  {
   "id": "a60",
   "title": "Association between eliminating water from surgical hand antisepsis at a large ophthalmic surgical hospital and cost",
   "authors": "Javitt MJ, Grossman A, Grajewski A, Javitt JC",
   "source": "JAMA Ophthalmol",
   "year": 2020,
   "type": "Study",
   "theme": "Theatre practice & waste",
   "design": "Cost analysis from accounting records and measured sink flow rates at one large US eye hospital, January to March 2019",
   "doi": "10.1001/jamaophthalmol.2020.0048",
   "url": null,
   "headline": "Switching to waterless alcohol-based surgical hand preparation could save tens of thousands of litres of water per theatre each year.",
   "key_numbers": [
    {
     "value": "15.9 L",
     "label": "water used by a scrub sink in a 2-minute period"
    },
    {
     "value": "61,631 L",
     "label": "water saved per operating room per year, plus $277 in water and sewer cost"
    },
    {
     "value": "$1,083",
     "label": "lower supply cost per theatre per year than aqueous soap"
    }
   ],
   "key_learning": [
    "Alcohol-based scrub is recommended by leading health organisations, yet water-based scrubbing remains common.",
    "The authors also project large staff-time savings, which depend on local scrub times."
   ],
   "why_it_matters": "Supports the \"rub, don't scrub\" action on the roadmap on water and cost grounds.",
   "try_this": "Check how your teams scrub between cases and talk to infection control about the first-scrub-of-the-list rule.",
   "caveats": "A financial and water analysis, not a carbon study, from a single US eye hospital. The staff-time savings are projections.",
   "flags": []
  },
  {
     "id": "a61",
     "title": "Clinical, economic and environmental evaluation of CoolStick compared to ethyl chloride to assess neuraxial sensory block level for caesarean delivery: a prospective observational study",
     "authors": "Bykar H, Craig R, O'Carroll JE, Bampoe S, Odor PM",
     "source": "Int J Obstet Anesth",
     "year": 2025,
     "type": "Study",
     "theme": "Regional & surgical",
     "design": "Single-centre prospective observational study, 50 caesarean deliveries, each tested with ethyl chloride and CoolStick",
     "doi": "10.1016/j.ijoa.2025.104349",
     "url": null,
     "headline": "A reusable CoolStick agreed well with ethyl chloride for cold block level at caesarean, and was modelled to save money and carbon.",
     "key_numbers": [
        {
           "value": "κ 0.77 and 0.63",
           "label": "agreement between CoolStick and ethyl chloride (left and right sides)"
        },
        {
           "value": "κ 0.04 to 0.09",
           "label": "agreement of either cold method with cotton wool light touch (poor)"
        },
        {
           "value": "229 kg CO₂e",
           "label": "modelled first-year saving for a hospital with 5,500 deliveries"
        }
     ],
     "key_learning": [
        "Cold level with CoolStick and ethyl chloride agreed well on both sides, with good concordance on Bland-Altman plots.",
        "Both cold methods agreed poorly with light touch tested by cotton wool.",
        "The authors modelled about £9,500 and 229 kg CO₂e saved in year one, then 238 kg a year, for a unit with 5,500 deliveries.",
        "They also collected patient feedback on how easy it was to tell the methods apart."
     ],
     "why_it_matters": "Supports trying CoolSticks in place of ethyl chloride for cold testing. It also repeats the point that cold and light touch are different tests.",
     "try_this": "If you trial CoolSticks, keep local light touch testing guidance for caesarean delivery and count cans before and after.",
     "caveats": "Single centre, 50 patients, observational. The cost and carbon figures are a model for one hospital size, not measured savings.",
     "flags": [
        "regional"
     ]
  },
  {
     "id": "a62",
     "title": "CoolStick vs. ethyl chloride spray for sensory block testing to light touch and cold for caesarean delivery under neuraxial anaesthesia: a paired method-comparison study with randomised test order",
     "authors": "Wikner M, Apps S, Gohil B, et al.",
     "source": "Int J Obstet Anesth",
     "year": 2026,
     "type": "Study",
     "theme": "Regional & surgical",
     "design": "Multicentre prospective paired method-comparison study, 64 planned caesarean deliveries, randomised test order",
     "doi": "10.1016/j.ijoa.2026.105290",
     "url": null,
     "headline": "CoolStick and ethyl chloride agreed closely overall, but CoolStick sometimes gave a light touch level several dermatomes lower.",
     "key_numbers": [
        {
           "value": "0.87",
           "label": "intraclass correlation for light touch (95% CI 0.78 to 0.92)"
        },
        {
           "value": "0.89",
           "label": "intraclass correlation for cold (95% CI 0.83 to 0.93)"
        },
        {
           "value": "64",
           "label": "women recruited, April to November 2025"
        }
     ],
     "key_learning": [
        "Median bias was 0 dermatomes for both light touch and cold.",
        "Limits of agreement for light touch were -1 to 4 dermatomes, so a few patients differed by several levels.",
        "CoolStick recorded light touch levels several dermatomes lower than ethyl chloride in a small proportion of patients.",
        "No patient reported pain within 60 minutes of the spinal injection."
     ],
     "why_it_matters": "Reassuring on average, but a reminder that a single device reading is not the whole picture when checking a caesarean block.",
     "try_this": "When you trial a CoolStick, treat an unexpectedly low level as a prompt to re-test, not as proof of a high block.",
     "caveats": "Small sample from one network. We read the abstract only. Results apply to caesarean delivery under spinal or combined spinal-epidural.",
     "flags": [
        "regional"
     ]
  },
  {
   "id": "a63",
   "title": "Quantifying the trifluoroacetic acid burden of a hospital group",
   "authors": "Reynard JT, Baxter I",
   "source": "Anaesthesia",
   "year": 2026,
   "type": "Study",
   "theme": "Anaesthetic gases",
   "design": "Science letter: estimate from 2025 pharmacy dispensing and estates refrigerant top-up records at one large UK NHS Trust (Newcastle)",
   "doi": "10.1111/anae.70504",
   "url": null,
   "headline": "About 95% of the trifluoroacetic acid (TFA) a large UK hospital group would form came from volatile anaesthetics, so using and releasing less gas is the most effective way to cut it.",
   "key_numbers": [
    {
     "value": "874 kg",
     "label": "TFA estimated to form from the Trust's 2025 use: 832 kg (95%) anaesthetics, 32 kg (4%) inhalers, 10 kg (1%) air conditioning"
    },
    {
     "value": "358–424 kg",
     "label": "less TFA a year if capture at 43% efficiency were applied to all volatile anaesthetic (208 kg at 25% efficiency)"
    },
    {
     "value": "1352 kg",
     "label": "sevoflurane used in 2025, plus 104 kg isoflurane"
    }
   ],
   "key_learning": [
    "TFA is highly persistent and mobile, and the European Chemicals Agency's risk committee has recommended classifying it as toxic to reproduction.",
    "Globally, volatile anaesthetics form 0.7 to 1.0 kilotonnes of TFA a year, 3–5% of the 21.8 kilotonnes formed from all sources in 2022; in this hospital group they dominated instead.",
    "Isoflurane alone would form 61 kg at its upper-limit yield, about the same as refrigerants and inhalers combined.",
    "Air-conditioning refrigerant is largely contained (152 kg top-up, 64% of the 237 kg installed charge), whereas almost all volatile anaesthetic is vented after one pass through the patient.",
    "Even a 10-fold increase in refrigerant losses would leave anaesthetics contributing 86% of the total (832/964 kg).",
    "The authors say their data strengthen the case for evaluating anaesthetic capture devices, which are not used in their hospital."
   ],
   "why_it_matters": "It moves the argument beyond carbon: for a hospital like ours, the quickest way to reduce a persistent 'forever chemical' load is to use less volatile anaesthetic, which fits low flows, TIVA and regional techniques.",
   "try_this": "Use this alongside the carbon figures when making the case for low flows and TIVA: less gas used means less TFA formed.",
   "caveats": "Estimates rely on dispensing and top-up records, not measured emissions, and on yields that remain uncertain (the sevoflurane yield is known only as an upper limit). Fluoropolymers were not included. One Trust with chilled-water theatre cooling, so results may differ elsewhere. A two-page science letter; we read the full text.",
   "flags": []
  },
  {
   "id": "a64",
   "title": "The financial and environmental cost of anaesthetic emergency drugs: comparing ampoules with prefilled syringes",
   "authors": "Parkinson EA, Plews E, Hewavitharane C, Catchpole G, Nunoo RA, Arora H, Chapman C",
   "source": "Cureus",
   "year": 2026,
   "type": "QI project",
   "theme": "Theatre practice & waste",
   "design": "Two-cycle prospective quality improvement study in nine non-obstetric theatres (about 12,000 cases a year) at one East Kent hospital; paper proforma, February 2024 and February 2025, scaled to a year",
   "doi": "10.7759/cureus.105373",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13088202/",
   "headline": "Moving emergency drugs from ampoules to mostly prefilled syringes cut wasted drug by 91% and the yearly bill for metaraminol, ephedrine and atropine by about a third.",
   "key_numbers": [
    {
     "value": "31.6%",
     "label": "cheaper overall at local prices: about £44,400 to £30,300 a year (about £1,560 per theatre); 51% at national tariff prices"
    },
    {
     "value": "48% to 9%",
     "label": "of drawn-up emergency drugs wasted (100 of 208, then 15 of 159)"
    },
    {
     "value": "91%",
     "label": "less carbon (3,372 to 294 kg CO2e a year) and 93% less waste (196.8 to 13.8 kg)"
    }
   ],
   "key_learning": [
    "The saving came from waste. A prefilled syringe can cost more than an ampoule, but it is only opened when needed.",
    "The first-cycle model predicted a 22% saving (about £9,900 a year); the measured saving was larger.",
    "Waste in the first cycle was mostly plastic (78 kg) and drug solution (54 kg), plus paper and glass.",
    "Excluding the ampoules still in use, the saving was 29.1%, so the result does not depend on a complete swap.",
    "Staff recorded their own waste, so the first step for any other hospital is to count its own."
   ],
   "why_it_matters": "It is the clearest cost case we have for the medicines project: our theatres stock emergency drugs as ampoules only, so we could audit our own waste and price the swap.",
   "try_this": "Restart the drug waste audit for emergency drugs only, then ask pharmacy to price ampoules against prefilled syringes using the Kent method.",
   "caveats": "One hospital, one month per cycle, self-reported, no statistical tests and no adjustment for case mix. Carbon uses NHS conversion factors and excludes manufacturing. Glycopyrronium practice also changed, which confounds the cost comparison. Medication errors were not measured. We read the full text.",
   "flags": []
  },
  {
   "id": "a65",
   "title": "Sustainable anaesthesia: how to make a difference",
   "authors": "Brooks L, Fang L, Slingo ME, Southall PJ",
   "source": "British Journal of Hospital Medicine",
   "year": 2026,
   "type": "Review",
   "theme": "Theatre practice & waste",
   "design": "Narrative review and position article from the Royal College of Anaesthetists Environmental Advisory Group, with six UK and international case studies",
   "doi": "10.31083/BJHM52083",
   "url": "https://ora.ox.ac.uk/objects/uuid:3d2dae2e-3a56-4c1e-a204-3a51c3c0cce1/files/r6108vf23f",
   "headline": "Six hospital case studies show sustainable anaesthesia often saves money as well as carbon: prefilled syringes, small nitrous oxide cylinders, CoolSticks and switching equipment off.",
   "key_numbers": [
    {
     "value": "£9,907",
     "label": "a year projected saving from prefilled emergency syringes at one nine-theatre site (9,655 ampoules prepared and unused, £22,628)"
    },
    {
     "value": "£12,000 to £2,500",
     "label": "yearly nitrous oxide cost at King's College Hospital after four manifolds were replaced by portable cylinders (emissions down 55%)"
    },
    {
     "value": "£26,000+",
     "label": "a year estimated saving from switching off idle theatre equipment for 13 hours overnight (190,212 kWh, Swansea Bay)"
    }
   ],
   "key_learning": [
    "Use less healthcare, only when necessary, and practise more efficiently: carbon is the priority metric.",
    "Phase out pipeline nitrous oxide, use low fresh gas flows, avoid desflurane, and open only what you need.",
    "Quit support before surgery works: 25% versus 8% still quit at one year in an Ontario trial.",
    "Reusable CoolStick replacing ethyl chloride in arthroplasty was reported to save £10,621 and 6,241 kg CO2e a year.",
    "Barriers: upfront cost, departmental budgets, confidence, space and multiple waste streams. Ring-fence savings for reinvestment.",
    "Ask suppliers for transparent life-cycle and cost analyses, and build carbon literacy to spot greenwashing."
   ],
   "why_it_matters": "A single, citable source from the College's own group that backs the cost-saving argument for several of our projects, including prefilled syringes, CoolStick and nitrous oxide.",
   "try_this": "Use the Sustainable Quality Improvement 'triple bottom line' (patient, financial, environmental) when you present any of our projects.",
   "caveats": "A narrative review with no systematic search. The case-study figures come from other reports and were not independently checked. The prefilled syringe figures are the first-cycle projection; the later measured result is in the Parkinson study. We read the full text.",
   "flags": []
  }
 ]
};
