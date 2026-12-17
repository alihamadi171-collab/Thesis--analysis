import json,re
d=json.load(open('refs.json'))
def names(a):
    a=a.replace(', &',',').replace(' & ',', ')
    out=[]
    for m in re.finditer(r"\s*([^,]+?), ((?:[A-Z][a-z]?\.(?:[ -]?))+)(?:,|$)",a):
        sur,ini=m.group(1).strip(),m.group(2).replace(' ','').strip()
        out.append(f"{sur}, {ini}")
    return '; '.join(out)
manual={
"HelpAge2014":"HelpAge International; Handicap International. Hidden Victims of the Syrian Crisis: Disabled, Injured and Older Refugees; HelpAge International: London, UK, 2014. Available online: https://www.helpage.org/silo/files/hidden-victims-of-the-syrian-crisis-disabled-injured-and-older-refugees.pdf.",
"Jahoda1982":"Jahoda, M. Employment and Unemployment: A Social-Psychological Analysis; Cambridge University Press: Cambridge, UK, 1982.",
"Ayalon2018":"Ayalon, L.; Tesch-Römer, C., Eds. Contemporary Perspectives on Ageism; Springer: Cham, Switzerland, 2018. https://doi.org/10.1007/978-3-319-73820-8.",
"Bronfenbrenner1979":"Bronfenbrenner, U. The Ecology of Human Development: Experiments by Nature and Design; Harvard University Press: Cambridge, MA, USA, 1979.",
"Gitterman2008":"Gitterman, A.; Germain, C.B. The Life Model of Social Work Practice: Advances in Theory and Practice, 3rd ed.; Columbia University Press: New York, NY, USA, 2008.",
"SAMHSA2014":"Substance Abuse and Mental Health Services Administration. SAMHSA's Concept of Trauma and Guidance for a Trauma-Informed Approach; HHS Publication No. SMA 14-4884; Substance Abuse and Mental Health Services Administration: Rockville, MD, USA, 2014.",
"Papadopoulos2022":"Papadopoulos, R.K. Therapeutic complexity. In Seeking Asylum and Mental Health: A Practical Guide for Professionals; Maloney, C., Nelki, J., Summers, A., Eds.; Cambridge University Press: Cambridge, UK, 2022; pp. 275–287. https://doi.org/10.1017/9781911623977.018.",
"Utting2015":"Utting, P., Ed. Social and Solidarity Economy: Beyond the Fringe; Zed Books: London, UK, 2015.",
"Clandinin2000":"Clandinin, D.J.; Connelly, F.M. Narrative Inquiry: Experience and Story in Qualitative Research; Jossey-Bass: San Francisco, CA, USA, 2000.",
"Riessman2008":"Riessman, C.K. Narrative Methods for the Human Sciences; SAGE: Thousand Oaks, CA, USA, 2008.",
"Lincoln1985":"Lincoln, Y.S.; Guba, E.G. Naturalistic Inquiry; SAGE: Beverly Hills, CA, USA, 1985.",
"Muhanna2020":"Muhanna-Matar, A. Beyond the Binary Understanding of Masculinities: Displaced Syrian Refugee Men Living with Disability and Chronic Illness in Jordan; Occasional Paper; Center for International and Regional Studies, Georgetown University in Qatar: Doha, Qatar, 2020. Available online: https://repository.library.georgetown.edu/handle/10822/1059208.",
"Pargament1997":"Pargament, K.I. The Psychology of Religion and Coping: Theory, Research, Practice; Guilford Press: New York, NY, USA, 1997.",
"UN2015":"United Nations. Transforming Our World: The 2030 Agenda for Sustainable Development; A/RES/70/1; United Nations General Assembly: New York, NY, USA, 2015.",
"Korkmaz2020":"Korkmaz Yaylagül, N.; Aslan, M. Yaşlılık, mültecilik ve sosyal dışlanma: Suriyeli yaşlı mültecilerin deneyimleri [Old age, refugees and social exclusion: Experiences of older Syrian refugees]. Çukurova Üniversitesi Sos. Bilim. Enst. Derg. 2020, 29, 406–422. Available online: https://dergipark.org.tr/tr/download/article-file/1211852.",
"Sidhva2021":"Sidhva, D.; Zuntz, A.-C.; al Akash, R.; Nashwan, A.; Al Majali, A. 'In exile, the woman became everything': Middle-aged Syrian women's contributions to family livelihoods during protracted displacement in Jordan. J. Humanit. Aff. 2021, 3, 4–15. https://doi.org/10.7227/JHA.054.",
"Zuntz2021":"Zuntz, A.-C. Refugees' transnational livelihoods and remittances: Syrian mobilities in the Middle East before and after 2011. J. Refug. Stud. 2021, 34, 1400–1422. https://doi.org/10.1093/jrs/feab016.",
"Lum2013":"Lum, T.Y.-S. Advancing research on productive aging activities in Greater Chinese societies. Ageing Int. 2013, 38, 171–178. https://doi.org/10.1007/s12126-012-9171-2.",
"Butler1969":"Butler, R.N. Age-ism: Another form of bigotry. Gerontologist 1969, 9, 243–246. https://doi.org/10.1093/geront/9.4_Part_1.243.",
}
abbr={"Conflict and Health":"Confl. Health","Health & Social Work":"Health Soc. Work","Social Science & Medicine":"Soc. Sci. Med.","PLOS ONE":"PLoS ONE","BMC Public Health":"BMC Public Health","Journal of Refugee Studies":"J. Refug. Stud.","Journal of Community & Applied Social Psychology":"J. Community Appl. Soc. Psychol.","Middle East Critique":"Middle East Crit.","Journal of Vocational Behavior":"J. Vocat. Behav.","JAMA":"JAMA","Current Psychiatry Reports":"Curr. Psychiatry Rep.","The Canadian Journal of Psychiatry":"Can. J. Psychiatry","The British Journal of Psychiatry":"Br. J. Psychiatry","Preventing Chronic Disease":"Prev. Chronic Dis.","Third World Quarterly":"Third World Q.","Social Work":"Soc. Work","Journal of Human Rights and Social Work":"J. Hum. Rights Soc. Work","American Journal of Public Health":"Am. J. Public Health","Clinical Social Work Journal":"Clin. Soc. Work J.","Current Directions in Psychological Science":"Curr. Dir. Psychol. Sci.","Science":"Science","International Journal of Disaster Risk Science":"Int. J. Disaster Risk Sci.","Qualitative Research":"Qual. Res.","European Journal of Ageing":"Eur. J. Ageing","International Journal of Nursing Studies":"Int. J. Nurs. Stud.","Qualitative Research in Psychology":"Qual. Res. Psychol.","Qualitative Research in Sport, Exercise and Health":"Qual. Res. Sport Exerc. Health","International Journal of Qualitative Methods":"Int. J. Qual. Methods","Qualitative Inquiry":"Qual. Inq.","Refuge":"Refuge","Signs: Journal of Women in Culture and Society":"Signs","Social Politics: International Studies in Gender, State & Society":"Soc. Polit.","Transactions of the Institute of British Geographers":"Trans. Inst. Br. Geogr.","Ethics and Social Welfare":"Ethics Soc. Welf.","Epidemiology and Psychiatric Sciences":"Epidemiol. Psychiatr. Sci.","World Psychiatry":"World Psychiatry","Journal of Religion & Spirituality in Social Work: Social Thought":"J. Relig. Spiritual. Soc. Work","Adversity and Resilience Science":"Advers. Resil. Sci.","Journal of Traumatic Stress":"J. Trauma. Stress","Women's Health":"Women's Health","The Gerontologist":"Gerontologist"}
out={};bad=[]
for k in d['order']:
    s=d['refs'][k]
    if k in manual: out[k]=manual[k];continue
    m=re.match(r"(.+?) \((\d{4})\)\. (.+)$",s)
    au,yr,rest=m.groups()
    doi=re.search(r"(https://doi\.org/\S+)$",rest).group(1)
    rest=rest[:-(len(doi))].strip()
    jm=None
    for j in sorted(abbr,key=len,reverse=True):
        i=rest.rfind('. '+j+', ')
        if i>0: jm=j;break
    if not jm: bad.append(k);continue
    title=rest[:i];tail=rest[i+len(jm)+4:].rstrip('.')
    vm=re.match(r"(\d+)(?:\([^)]*\))?(?:, (?:Article )?(.+))?",tail)
    vol,pg=vm.group(1),vm.group(2)
    ref=f"{names(au)} {title}. {abbr[jm]} {yr}, {vol}"+(f", {pg}" if pg else "")+f". {doi}."
    out[k]=ref
print('BAD',bad)
json.dump(out,open('refs_mdpi.json','w'),ensure_ascii=False,indent=0)
for i,k in enumerate(d['order'],1): print(i,out.get(k))
