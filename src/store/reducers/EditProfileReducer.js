import actionTypes from '../actions/actionTypes';

const initialState = {
  isLogged: false,
  isLoading: false,
  messageError: "",
  isSuccess: false,
  user: null,
  dataStepOne: {
    name: '',
    frigana: '',
    birthday: new Date(),
    currentOccupation: 0,
    mainBusiness: 0,
    email: '',
    selectInformation: '',
    phoneNumber: '',
    gender: '0',
    numberJoin: 0,
    streetAddress: '',
    companyName: '',
    representativeName: '',
    representativeNameFrigana: '',
    representativePhone: '',
    personChargeName: '',
    personChargeFrigana: '',
    personChargePhone: '',
    storeDescription: '',
    otherInput: '',
    PRAboutProducts: '',
    sns: false,
    signboard: false,
    acquaintances: false,
    relationship: false,
    other: false,
  }
};

const editProfileReducer = (state = initialState, action) => {
  const { type, payload, isLoading } = action;
  const {dataStepOne} = state;
  switch (type) {
    case actionTypes.AUTH_USER_IS_LOADING:
      return {
        ...state,
        isLoading,
      };
    case actionTypes.AUTH_USER_IS_LOADING_SUCCESS:
      console.log(payload.info.birthday, 'payload')
      return {
        ...state,
        user: payload,
        isLoading: false,
        isSuccess: true,
        dataStepOne: {
          ...dataStepOne,
          name: payload.name,
          frigana: payload.info.furigana,
          birthday: payload.info.birthday,
          currentOccupation: payload.info.occupation,
          mainBusiness: payload.info.occupation,
          email: payload.email,
          selectInformation: payload.info.user_type,
          phoneNumber: payload.phone,
          gender: payload.info.gender,
          numberJoin: payload.info.open_store_times,
          streetAddress: payload.info.address,
          companyName: payload.info.company_name,
          representativeName: payload.info.representative_name,
          representativeNameFrigana: payload.info.representative_name_furigana,
          representativePhone: payload.info.representative_phone_number,
          personChargeName: payload.info.curator,
          personChargeFrigana: payload.info.curator_furigana,
          personChargePhone: payload.info.landline_number,
          storeDescription: payload.info.store_description,
          otherInput: payload.info.type_know_other,
          PRAboutProducts: payload.info.pro_product,
          sns: payload.info.type_know[1],
          signboard: payload.info.type_know[2],
          acquaintances: payload.info.type_know[3],
          relationship: payload.info.type_know[4],
          other: payload.info.type_know[5],
        }
      };
    case actionTypes.EDIT_DATA_PROFILE_STEP_ONE:
      if (action.typeData === 'name') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            name: payload.name,
          },
        }
      }
      if (action.typeData === 'furigana') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            frigana: payload.frigana,
          },
        }
      }
      if (action.typeData === 'birthday') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            birthday: payload.birthday,
          },
        }
      }
      if (action.typeData === 'currentOccupation') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            currentOccupation: payload.currentOccupation,
          },
        }
      }
      if (action.typeData === 'mainBusiness') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            mainBusiness: payload.mainBusiness,
          },
        }
      }
      if (action.typeData === 'phone') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            phoneNumber: payload.phoneNumber,
          },
        }
      }
      if (action.typeData === 'gender') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            gender: payload.gender,
          },
        }
      }
      if (action.typeData === 'numberJoin') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            numberJoin: payload.numberJoin,
          },
        }
      }
      if (action.typeData === 'address') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            streetAddress: payload.streetAddress,
          },
        }
      }
      if (action.typeData === 'company_name') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            companyName: payload.companyName,
          },
        }
      }
      if (action.typeData === 'representative_name') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            representativeName: payload.representativeName,
          },
        }
      }
      if (action.typeData === 'representative_name_furigana') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            representativeNameFrigana: payload.representativeNameFrigana,
          },
        }
      }
      if (action.typeData === 'representative_phone_number') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            representativePhone: payload.representativePhone,
          },
        }
      }
      if (action.typeData === 'curator') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            personChargeName: payload.personChargeName,
          },
        }
      }
      if (action.typeData === 'curator_furigana') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            personChargeFrigana: payload.personChargeFrigana,
          },
        }
      }
      if (action.typeData === 'landline_number') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            personChargePhone: payload.personChargePhone,
          },
        }
      }
      if (action.typeData === 'store_description') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            storeDescription: payload.storeDescription,
          },
        }
      }
      if (action.typeData === 'otherInput') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            otherInput: payload.otherInput,
          },
        }
      }
      if (action.typeData === 'pro_product') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            PRAboutProducts: payload.PRAboutProducts,
          },
        }
      }
      if (action.typeData === 'sns') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            sns: payload.sns,
          },
        }
      }
      if (action.typeData === 'signboard') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            signboard: payload.signboard,
          },
        }
      }
      if (action.typeData === 'acquaintances') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            acquaintances: payload.acquaintances,
          },
        }
      }
      if (action.typeData === 'relationship') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            relationship: payload.relationship,
          },
        }
      }
      if (action.typeData === 'other') {
        return {
          ...state,
          isLoading: false,
          dataStepOne: {...dataStepOne,
            other: payload.other,
          },
        }
      }
      break;
    default:
      return state;
  }
};

export default editProfileReducer;
