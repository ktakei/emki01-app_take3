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
  { label: i18n.t('registerUserInformation.companyEmployees'), value: 1 },
  { label: i18n.t('registerUserInformation.civilServants'), value: 2 },
  { label: i18n.t('registerUserInformation.doctorOrAttorney'), value: 3 },
  { label: i18n.t('registerUserInformation.selfEmployedFreelancers'), value: 4 },
  { label: i18n.t('registerUserInformation.temporaryEmployees'), value: 5 },
  { label: i18n.t('registerUserInformation.partTimeWorkers'), value: 6 },
  { label: i18n.t('registerUserInformation.receivingAPension'), value: 7 },
  { label: i18n.t('registerUserInformation.Unemployed'), value: 8 },
  { label: i18n.t('registerUserInformation.ForStudents'), value: 9 },
];

const annualIncomeInformation = [
  { label: i18n.t('registerUserInformation.noTime'), value: 1 },
  { label: i18n.t('registerUserInformation.oneTime'), value: 2 },
  { label: i18n.t('registerUserInformation.twoTime'), value: 3 },
  { label: i18n.t('registerUserInformation.from3To5Time'), value: 4 },
  { label: i18n.t('registerUserInformation.from5To10Time'), value: 5 },
  { label: i18n.t('registerUserInformation.over10Time'), value: 6 },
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

const vehicleInspectionCertificate = [
  {
    label: i18n.t('registerUserInformation.bodyVehicle'),
    value: 0
  },
  {
    label: i18n.t('registerUserInformation.towingVehicle'),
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
  vehicleInspectionCertificate,
};

export default common;
