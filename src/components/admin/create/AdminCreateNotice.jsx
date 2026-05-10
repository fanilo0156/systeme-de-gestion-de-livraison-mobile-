import { Text, View } from "react-native";

import styles from "../../../styles/adminCreateLivraison.styles";

function AdminCreateNotice({ erreur, succes }) {
  return (
    <>
      {erreur ? (
        <View style={styles.noticeError}>
          <Text style={styles.noticeErrorText}>{erreur}</Text>
        </View>
      ) : null}

      {succes ? (
        <View style={styles.noticeSuccess}>
          <Text style={styles.noticeSuccessText}>{succes}</Text>
        </View>
      ) : null}
    </>
  );
}

export default AdminCreateNotice;