import i18n from '../translations';

const individualOrCorporation = [
  {
    label: i18n.t('registerSellerInformation.individual'),
    value: 0
  },
  {
    label: i18n.t('registerSellerInformation.corporation'),
    value: 1
  }
];

const mainBusiness = [
  { label: i18n.t('registerSellerInformation.companyEmployees'), value: 1 },
  { label: i18n.t('registerSellerInformation.civilServants'), value: 2 },
  { label: i18n.t('registerSellerInformation.doctorOrAttorney'), value: 3 },
  { label: i18n.t('registerSellerInformation.selfEmployedFreelancers'), value: 4 },
  { label: i18n.t('registerSellerInformation.temporaryEmployees'), value: 5 },
  { label: i18n.t('registerSellerInformation.partTimeWorkers'), value: 6 },
  { label: i18n.t('registerSellerInformation.receivingAPension'), value: 7 },
  { label: i18n.t('registerSellerInformation.Unemployed'), value: 8 },
  { label: i18n.t('registerSellerInformation.ForStudents'), value: 9 },
];

const annualIncomeInformation = [
  { label: i18n.t('registerSellerInformation.LessThan3Million'), value: 1 },
  { label: i18n.t('registerSellerInformation.from3MillionTo5Million'), value: 2 },
  { label: i18n.t('registerSellerInformation.from5MillionTo75million'), value: 3 },
  { label: i18n.t('registerSellerInformation.from75millionTo10million'), value: 4 },
  { label: i18n.t('registerSellerInformation.Over10Million'), value: 5 },
];

const genderData = [
  {
    label: i18n.t('registerSellerInformation.male'),
    value: 0
  },
  {
    label: i18n.t('registerSellerInformation.female'),
    value: 1
  }
];

const yourIdentityData = [
  {
    label: i18n.t('registerSellerInformation.HeadOfHousehold'),
    value: 0
  },
  {
    label: i18n.t('registerSellerInformation.NonHouseholdHead'),
    value: 1
  }
];

const numberOfHouseholds = [
  { label: i18n.t('registerSellerInformation.onePerson'), value: 1 },
  { label: i18n.t('registerSellerInformation.twoPeople'), value: 2 },
  { label: i18n.t('registerSellerInformation.threePersons'), value: 3 },
  { label: i18n.t('registerSellerInformation.fourPeople'), value: 4 },
  { label: i18n.t('registerSellerInformation.fiveOrMore'), value: 5 },
]

const common = {
  individualOrCorporation,
  mainBusiness,
  annualIncomeInformation,
  genderData,
  yourIdentityData,
  numberOfHouseholds
};

export default common;
