import { Text, View } from "react-native";

import styles from "../../../styles/adminGestionLivreur.styles";

function AdminLivreurNotice({ erreur, succes }) {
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

export default AdminLivreurNotice;