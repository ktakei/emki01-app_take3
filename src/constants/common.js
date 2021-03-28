import i18n from '../translations';

const individualOrCorporation = [
  {
    label: i18n.t('registerUserInformation.individual'),
    value: 0
  },
  {
    label: i18n.t('registerUserInformation.corporation'),
    value: 1
  }
];

const mainBusiness = [
  { label: i18n.t('registerUserInformation.companyEmployees'), value: i18n.t('registerUserInformation.companyEmployees') },
  { label: i18n.t('registerUserInformation.civilServants'), value: i18n.t('registerUserInformation.civilServants') },
  { label: i18n.t('registerUserInformation.doctorOrAttorney'), value: i18n.t('registerUserInformation.doctorOrAttorney') },
  { label: i18n.t('registerUserInformation.selfEmployedFreelancers'), value: i18n.t('registerUserInformation.selfEmployedFreelancers') },
  { label: i18n.t('registerUserInformation.temporaryEmployees'), value: i18n.t('registerUserInformation.temporaryEmployees') },
  { label: i18n.t('registerUserInformation.partTimeWorkers'), value: i18n.t('registerUserInformation.partTimeWorkers') },
  { label: i18n.t('registerUserInformation.receivingAPension'), value: i18n.t('registerUserInformation.receivingAPension') },
  { label: i18n.t('registerUserInformation.Unemployed'), value: i18n.t('registerUserInformation.Unemployed') },
  { label: i18n.t('registerUserInformation.ForStudents'), value: i18n.t('registerUserInformation.ForStudents') },
];

const annualIncomeInformation = [
  { label: i18n.t('registerUserInformation.noTime'), value: i18n.t('registerUserInformation.noTime') },
  { label: i18n.t('registerUserInformation.oneTime'), value: i18n.t('registerUserInformation.oneTime') },
  { label: i18n.t('registerUserInformation.twoTime'), value: i18n.t('registerUserInformation.twoTime') },
  { label: i18n.t('registerUserInformation.from3To5Time'), value: i18n.t('registerUserInformation.from3To5Time') },
  { label: i18n.t('registerUserInformation.from5To10Time'), value: i18n.t('registerUserInformation.from5To10Time') },
  { label: i18n.t('registerUserInformation.over10Time'), value: i18n.t('registerUserInformation.over10Time') },
];

const genderData = [
  {
    label: i18n.t('registerUserInformation.male'),
    value: 0
  },
  {
    label: i18n.t('registerUserInformation.female'),
    value: 1
  }
];

const yourIdentityData = [
  {
    label: i18n.t('registerUserInformation.HeadOfHousehold'),
    value: 0
  },
  {
    label: i18n.t('registerUserInformation.NonHouseholdHead'),
    value: 1
  }
];

const numberOfHouseholds = [
  { label: i18n.t('registerUserInformation.onePerson'), value: 1 },
  { label: i18n.t('registerUserInformation.twoPeople'), value: 2 },
  { label: i18n.t('registerUserInformation.threePersons'), value: 3 },
  { label: i18n.t('registerUserInformation.fourPeople'), value: 4 },
  { label: i18n.t('registerUserInformation.fiveOrMore'), value: 5 },
];


const tax = [
  {
    label: i18n.t('registerItem.taxIncluded'),
    value: 0
  },
  {
    label: i18n.t('registerItem.taxation'),
    value: 1
  }
];

const common = {
  individualOrCorporation,
  mainBusiness,
  annualIncomeInformation,
  genderData,
  yourIdentityData,
  numberOfHouseholds,
  tax,
};

export default common;
