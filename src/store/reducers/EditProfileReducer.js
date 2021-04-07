/* eslint-disable consistent-return */
import actionTypes from '../actions/actionTypes';

const initialState = {
  isLogged: false,
  isLoading: false,
  messageError: "",
  isSuccess: false,
  isDisabled: false,
  user: null,
  dataSteptwo: {
    restaurantBusiness: false,
    confectioneryManufacturing: false,
    coffeeBusiness: false,
    foodstuffsIndustry: false,
    meatBusiness: false,
    dairyBusiness: false,
    seafoodBusiness: false,
    mainProductNames: '',
    priceFrom: '',
    priceTo: '',
    priceType: 0,
  },
  addresses: [],
  attachmentVehicle: [],
  images: {
    attachment_id: [],
    attachment_id_front: [],
    attachment_id_back: [],
    attachment_seal_certificate: [],
    attachment_registry: [],
    attachment_vehicle: [],
    attachment_food_hygiene: [],
    attachment_insurance: [],
    attachment_face_photo: [],
    attachment_car_photo: [],
    attachment_other_photo: [],
    attachment_vehicle_extra: [],
    bodyNumber: [],
  },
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
    numberJoin: '',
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
  },
  errors: {
    name: '',
    frigana: '',
    phoneNumber: '',

    currentOccupation: '',
    mainBusiness: '',

    otherInput: '',
    streetAddress: '',
    PRAboutProducts: '',

    address: {
      0: {
        province: '',
        zip_code: '',
        district: '',
        images: '',
      },
    },
    companyName: '',
    representativeName: '',
    representativeNameFrigana: '',
    personChargeName: '',
    personChargeFrigana: '',
    personChargePhone: '',
    representativePhone: '',
    images: {},
  },
};

const editProfileReducer = (state = initialState, action) => {
  const { type, payload, isLoading } = action;
  const {dataSteptwo, images, dataStepOne, errors} = state;
  switch (type) {
    case actionTypes.AUTH_USER_IS_LOADING:
      return {
        ...state,
        isLoading,
        isDisabled: false,
      };
    case actionTypes.AUTH_USER_IS_LOADING_SUCCESS:
      return {
        ...state,
        user: payload,
        isLoading: false,
        isSuccess: true,
        dataSteptwo: {
          ...dataSteptwo,
          restaurantBusiness: payload.info.registration_information[0],
          confectioneryManufacturing: payload.info.registration_information[2],
          coffeeBusiness: payload.info.registration_information[4],
          foodstuffsIndustry: payload.info.registration_information[6],
          meatBusiness: payload.info.registration_information[1],
          dairyBusiness: payload.info.registration_information[3],
          seafoodBusiness: payload.info.registration_information[5],
          mainProductNames: payload.info.product_name,
          priceFrom: payload.info.price_from,
          priceTo: payload.info.price_to,
          priceType: payload.info.price_type,
        },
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
    case actionTypes.EDIT_DATA_STEP_TWO_PROFILE:
      if (action.typeData === 'restaurantBusiness') {
        return {
          ...state,
          isLoading: false,
          dataSteptwo: {
            ...dataSteptwo,
            restaurantBusiness: payload.restaurantBusiness,
          },
        }
      };
      if (action.typeData === 'seafoodBusiness') {
        return {
          ...state,
          isLoading: false,
          dataSteptwo: {
            ...dataSteptwo,
            seafoodBusiness: payload.seafoodBusiness,
          },
        }
      };
      if (action.typeData === 'confectioneryManufacturing') {
        return {
          ...state,
          isLoading: false,
          dataSteptwo: {
            ...dataSteptwo,
            confectioneryManufacturing: payload.confectioneryManufacturing,
          },
        }
      };
      if (action.typeData === 'meatBusiness') {
        return {
          ...state,
          isLoading: false,
          dataSteptwo: {
            ...dataSteptwo,
            meatBusiness: payload.meatBusiness,
          },
        }
      };
      if (action.typeData === 'coffeeBusiness') {
        return {
          ...state,
          isLoading: false,
          dataSteptwo: {
            ...dataSteptwo,
            coffeeBusiness: payload.coffeeBusiness,
          },
        }
      };
      if (action.typeData === 'foodstuffsIndustry') {
        return {
          ...state,
          isLoading: false,
          dataSteptwo: {
            ...dataSteptwo,
            foodstuffsIndustry: payload.foodstuffsIndustry,
          },
        }
      };
      if (action.typeData === 'dairyBusiness') {
        return {
          ...state,
          isLoading: false,
          dataSteptwo: {
            ...dataSteptwo,
            dairyBusiness: payload.dairyBusiness,
          },
        }
      };
      if (action.typeData === 'mainProductNames') {
        return {
          ...state,
          isLoading: false,
          dataSteptwo: {
            ...dataSteptwo,
            mainProductNames: payload.mainProductNames,
          },
        }
      };
      if (action.typeData === 'priceFrom') {
        return {
          ...state,
          isLoading: false,
          dataSteptwo: {
            ...dataSteptwo,
            priceFrom: payload.priceFrom,
          },
        }
      };
      if (action.typeData === 'priceTo') {
        return {
          ...state,
          isLoading: false,
          dataSteptwo: {
            ...dataSteptwo,
            priceTo: payload.priceTo,
          },
        }
      };
      if (action.typeData === 'priceType') {
        return {
          ...state,
          isLoading: false,
          dataSteptwo: {
            ...dataSteptwo,
            priceType: payload.priceType,
          },
        }
      };
      break;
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
    case actionTypes.EDIT_DATA_STEP_THREE_PROFILE:
      return {
        ...state,
        addresses: [...payload]
      };
    case actionTypes.EDIT_DATA_STEP_FOUR_PROFILE:
      if (action.typeData === 'vehicle') {
        return {
          ...state,
          isLoading: false,
          images: {
            ...images,
            vehicle: payload.vehicle,
          },
        }
      };
      if (action.typeData === 'select_vehicle_inspection') {
        return {
          ...state,
          isLoading: false,
          attachmentVehicle: payload.select_vehicle_inspection
        }
      };
      if (action.typeData === 'bodyNumber') {
        return {
          ...state,
          isLoading: false,
          images: {
            ...images,
            bodyNumber: payload.bodyNumber,
          },
        }
      };
      if (action.typeData === 'attachment_other_photo') {
        return {
          ...state,
          isLoading: false,
          images: {
            ...images,
            attachment_other_photo: payload.attachment_other_photo,
          },
        }
      };
      if (action.typeData === 'attachment_car_photo') {
        return {
          ...state,
          isLoading: false,
          images: {
            ...images,
            attachment_car_photo: payload.attachment_car_photo,
          },
        }
      };
      if (action.typeData === 'attachment_id_front') {
        return {
          ...state,
          isLoading: false,
          images: {
            ...images,
            attachment_id_front: payload.attachment_id_front,
          },
        }
      };
      if (action.typeData === 'attachment_id_back') {
        return {
          ...state,
          isLoading: false,
          images: {
            ...images,
            attachment_id_back: payload.attachment_id_back,
          },
        }
      };
      if (action.typeData === 'attachment_id') {
        return {
          ...state,
          isLoading: false,
          images: {
            ...images,
            attachment_id: payload.attachment_id,
          },
        }
      };
      if (action.typeData === 'attachment_vehicle') {
        return {
          ...state,
          isLoading: false,
          images: {
            ...images,
            attachment_vehicle: payload.attachment_vehicle,
          },
        }
      };
      if (action.typeData === 'attachment_vehicle_extra') {
        return {
          ...state,
          isLoading: false,
          images: {
            ...images,
            attachment_vehicle_extra: payload.attachment_vehicle_extra,
          },
        }
      };
      if (action.typeData === 'attachment_food_hygiene') {
        return {
          ...state,
          isLoading: false,
          images: {
            ...images,
            attachment_food_hygiene: payload.attachment_food_hygiene,
          },
        }
      };
      if (action.typeData === 'attachment_insurance') {
        return {
          ...state,
          isLoading: false,
          images: {
            ...images,
            attachment_insurance: payload.attachment_insurance,
          },
        }
      };
      if (action.typeData === 'attachment_face_photo') {
        return {
          ...state,
          isLoading: false,
          images: {
            ...images,
            attachment_face_photo: payload.attachment_face_photo,
          },
        }
      };
      if (action.typeData === 'attachment_seal_certificate') {
        return {
          ...state,
          isLoading: false,
          images: {
            ...images,
            attachment_seal_certificate: payload.attachment_seal_certificate,
          },
        }
      };
      if (action.typeData === 'attachment_registry') {
        return {
          ...state,
          isLoading: false,
          images: {
            ...images,
            attachment_registry: payload.attachment_registry,
          },
        }
      };
      break;
    case actionTypes.REGISTER_ACCOUNT_ERROR:
      return {
        ...state,
        errors: {
          ...errors,
          name: payload.name,
          frigana: payload.frigana,
          phoneNumber: payload.phoneNumber,
          currentOccupation: payload.currentOccupation,
          otherInput: payload.otherInput,
          streetAddress: payload.streetAddress,
          PRAboutProducts: payload.PRAboutProducts,

          companyName: payload.companyName,
          representativeName: payload.representativeName,
          representativeNameFrigana: payload.representativeNameFrigana,
          personChargeName: payload.personChargeName,
          personChargeFrigana: payload.personChargeFrigana,
          personChargePhone: payload.personChargePhone,
          representativePhone: payload.representativePhone,
          mainBusiness: payload.mainBusiness,

          address: {
            ...action.payload.arrError,
          },
          images: {
            ...action.payload.images,
          },
          licensePlates: {
            ...action.payload.licensePlates,
          }
        }
      }
    case actionTypes.DISABLE_BUTTON_EDIT_PROFILE:
      return {
        ...state,
        isDisabled: action.isEnable,
      };
    case actionTypes.RESET_STATE_EDIT_PROFILE:
    return initialState;
      default:
    return state;
  }
};

export default editProfileReducer;
