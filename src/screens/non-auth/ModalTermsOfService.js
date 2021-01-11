import React  from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
} from 'react-native';
import styles  from '../../styles/non-auth/registerUser';
import TermsOfServiceContent from '../../components/TermsOfServiceContent';

export default function ModalTermsOfService ({ modalVisible, setModalVisible}) {
  return (
    <>
      <Modal
        animationType="none"
        transparent
        visible={modalVisible}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <ScrollView>
              <Text style={styles.textTermsOfService}>
                利用規約
              </Text>
              <TermsOfServiceContent />
            </ScrollView>

            <TouchableOpacity
              style={{ ...styles.openButton }}
              onPress={() => { setModalVisible(false) }}
            >
              <Text style={styles.textStyle}>
                OK
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  )
}
