/* eslint-disable consistent-return */
import actionTypes from '../actions/actionTypes';

const initialState = {
  isLogged: false,
  isLoading: false,
  messageError: "",
  isSuccess: false,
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
  images: {
    attachment_id: [],
    attachment_id_front: [],
    attachment_id_back: [],
    // attachment_seal_certificate: [],
    // attachment_registry: [],
    attachment_vehicle: [],
    // attachmentBusiness: [],
    attachment_food_hygiene: [],
    attachment_insurance: [],
    attachment_face_photo: [],
    attachment_car_photo: [],
    attachment_other_photo: [],
  },
};

const editProfileReducer = (state = initialState, action) => {
  const { type, payload, isLoading } = action;
  const {dataSteptwo, images} = state;
  switch (type) {
    case actionTypes.AUTH_USER_IS_LOADING:
      return {
        ...state,
        isLoading,
      };
    case actionTypes.AUTH_USER_IS_LOADING_SUCCESS:
      return {
        ...state,
        user: payload,
        isLoading: false,
        isSuccess: true,
        dataSteptwo: {...dataSteptwo,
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
      case actionTypes.EDIT_DATA_STEP_THREE_PROFILE:
        return {
          ...state,
          addresses: [...payload]
        };
      case actionTypes.EDIT_DATA_STEP_FOUR_PROFILE:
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
      default:
      return state;
  }
};

export default editProfileReducer;
