/**
 * Records of the catalogs that a person decided not to list, by the id each catalog gives them. The job skips them before
 * it compares or reads anything. Never write here what the title says when the reason is `names-a-patient`.
 *
 * An author who asks to leave the catalog goes here too, as `asked`, and their work leaves `research.json` the same day.
 */
export type Exception = 'names-a-patient' | 'wrong-record' | 'same-work' | 'other-country' | 'other-subject' | 'asked';
export const EXCEPTIONS: Record<string, Exception> = {
  // The title carries the name given to the person of a clinical case.
  'openalex:W7216741607': 'names-a-patient',
  'openalex:W4394700089': 'names-a-patient',
  UY_1681e11f4f881b2bd514c26e5601c4ae: 'names-a-patient',
  // The life of a child, told under a first name.
  AR_34f181b0e4dcaeb2ab38a39611be644c: 'names-a-patient',
  // The journal published this title with the abstract of another article, about people who survived cancer.
  'openalex:W7217798310': 'wrong-record',
  // OpenAlex joined the title of one article to the abstract of another, about drugs in Uruguay.
  'openalex:W4391709009': 'wrong-record',
  'openalex:W2940644373': 'wrong-record',
  // A letter to the journal, with the foot of the page as its title.
  'researchgate:363857069': 'wrong-record',
  // The title is the one of its journal: the repository of Chile has the article under its own.
  'openalex:W7240110295': 'wrong-record',
  // The same article in another language, or with a cut title: the one in Spanish stays.
  UY_3e69dda37b1ab66416ccc4cceff4de26: 'same-work',
  UY_ce695cf82703afb2eb7e049fbf208fca: 'same-work',
  UY_34a4d2ae24e398110ed55f5be47abbe8: 'same-work',
  UY_2530a506b88de0d596fd6c2e2a8659d5: 'same-work',
  'openalex:W1730128206': 'same-work',
  UY_87b233f8cac271ac7c6c90792dca6898: 'same-work',
  UY_6527c91c6b7fc83599a43689d60c9480: 'same-work',
  'openalex:W4406371346': 'same-work',
  'pubmed:31017994': 'same-work',
  'openalex:W3187964483': 'same-work',
  'openalex:W7217508921': 'same-work',
  'openalex:W7216201452': 'same-work',
  'openalex:W4403333741': 'same-work',
  'openalex:W4406337879': 'same-work',
  'openalex:W2290359769': 'same-work',
  'openalex:W3200859175': 'same-work',
  'openalex:W7219417442': 'same-work',
  'researchgate:389260861': 'same-work',
  'researchgate:404371264': 'same-work',
  'researchgate:289709974': 'same-work',
  'researchgate:376749831': 'same-work',
  'researchgate:237053586': 'same-work',
  // The same paper of a congress, with other words in its title.
  'researchgate:355680661': 'same-work',
  // The first version, before the journal published it.
  'researchgate:400746475': 'same-work',
  'researchgate:386747688': 'same-work',
  'researchgate:373402006': 'same-work',
  'openalex:W4389568976': 'same-work',
  // The title in English of an article that is listed in Spanish.
  UY_78dd8e200ac493f193ffc9368deadb7c: 'same-work',
  UY_08dae5c284fe0446411d348f2986f8cc: 'same-work',
  UY_f8a6729a3246b60f4c334eb6439b6364: 'same-work',
  // Repositories of other countries that keep an article already listed, in another language or as a citation.
  EC_e9834ccb73c556599f43f48276c653ce: 'same-work',
  EC_66c14f2436c027eaa1a22d48489fef55: 'same-work',
  BR_56904bb44c36af0c18ab88e1679a3fbc: 'same-work',
  AR_07ef90cb16b2bce830f2a9bf3b4da8ff: 'same-work',
  'es-ce4906128cbaf9eed3becd9f4a59e88f': 'same-work',
  BR_a0809497b3a9cebb528ea66bbf0ceac5: 'same-work',
  CR_4784554fb924958a10f9f9f8cf23d609: 'same-work',
  AR_cebdaa4505d6570ab06ff47c46d0c168: 'same-work',
  BR_0217ec95de81ead2626e2037403f58da: 'same-work',
  BR_819ea4b08c469e22dc00c23e9456a4dd: 'same-work',
  BR_a7ca48d97bfbf150b5e809ee2d281c9b: 'same-work',
  BR_5ea3907e078295816eab48dc90ec9720: 'same-work',
  'es-fe0663d4709ae9e77da4711da106a086': 'same-work',
  BR_4de0b6b80197175d645ba3634b82ad0a: 'same-work',
  // The title in English of an article that a journal of Chile has open in Spanish.
  'researchgate:400569704': 'same-work',
  // Three clinical cases of the Revista Médica that OpenAlex lists with other words in their titles.
  'rmu:361': 'same-work',
  'rmu:422': 'same-work',
  'rmu:839': 'same-work',
  // Half of the title: the other record of the same thesis has it whole.
  'openalex:W7125359591': 'same-work',
  UY_3a8f6594a579c4b3b73ee4e4f9f76f8b: 'same-work',
  'openalex:W7125361434': 'same-work',
  // The chapter that OpenAlex has with its book.
  'researchgate:361795779': 'same-work',
  // The same study with its title in Spanish: the record that our pages cite stays.
  'researchgate:283491176': 'same-work',
  // Records of repositories abroad with the title in another language: the same address, DOI or people studied.
  BR_7ba32b63c3be04b363f9892617512c85: 'same-work',
  BR_7c6a63245244c120171c66214948e832: 'same-work',
  BR_987caf5bb23f2a5bc07bd62eae0dfd44: 'same-work',
  AR_99035a22699b2c328c3b7ba84d4f4087: 'same-work',
  // A survey of carers of a town of Spain, that a journal of Uruguay published. Only the whole document says where.
  'openalex:W2972990266': 'other-country',
  UY_321669e3d5ca58e57fee176cb1e1f22e: 'other-country',
  // It compares the law of Uruguay with others and measures people of the United States.
  'openalex:W3007976747': 'other-country',
  // The law of Peru on harassment at work, compared with the ones of three countries.
  PE_f0574a16047fc66fe3e589a8e347518b: 'other-country',
  PE_f3b4811d10f386cefdcdbfe376b21e73: 'other-country',
  // It names Uruguay as an example of a country that regulated cannabis, without a figure of here.
  CO_cb453d77b98590d2d8aff93c19071d66: 'other-country',
  // What teachers think that makes a child able to learn: no disorder nor disability in it.
  EC_f86bf4d87fd53be5dd39364b7e1f1bd4: 'other-subject',
  // Two essays about the country as a whole that name mental health as one problem among five.
  'researchgate:415824536': 'other-subject',
  'researchgate:415824199': 'other-subject',
  // A talk on institutions and sexual violence that says nothing about Uruguay but where it was given.
  'researchgate:335475257': 'other-subject',
};

/**
 * Works whose page links only to the page of their journal: their document tells methods of suicide, or copies notes. Neither
 * its file nor its page in ResearchGate, which offers the same file, is linked.
 */
export const NOT_LINKED: ReadonlySet<string> = new Set([
  'openalex:W3014432920',
  'openalex:W3132168443',
  'researchgate:346057495',
  'openalex:W1948952269',
  'openalex:W2112060735',
  'openalex:W2205351008',
  'openalex:W4408343797',
]);

/**
 * Works whose subject is a method of suicide: whatever a page told of them would tell it. Theirs shows the record alone. The
 * job takes out what it wrote.
 */
export const NOT_TOLD: ReadonlySet<string> = new Set(['openalex:W2205351008', 'UY_09f24c512d8323f48da5709a0242cc09']);

/**
 * What closes the page of a work and says something its document does not, found by comparing them after both checks of the
 * job let it through. The job writes the page without it. Read the document before adding one.
 */
export const WRONG_SUMS: Record<string, ('conclusion' | 'chart')[]> = {
  // It counts calls to the team, and its author says that nobody could tell how many of them were a crisis.
  'spu:2004-servicio-de-emergencia-del-hospital-vilardebo': ['conclusion'],
  // Its title gives as a cause what the survey asked as what happened while drinking.
  'pubmed:21395893': ['chart'],
};
