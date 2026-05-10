import { useMemo, useState } from "react";
import { ActivityIndicator, ScrollView, View } from "react-native";

import { useTheme } from "../../hooks/useTheme";
import { useLanguage } from "../../hooks/useLanguage";
import { useAdminCreateLivraison } from "../../hooks/useAdminCreateLivraison";

import AdminHeaderActions from "../../components/admin/AdminHeaderActions";
import AdminFormSection from "../../components/admin/create/AdminFormSection";
import AdminSelectModal from "../../components/admin/create/AdminSelectModal";
import AdminCreateHeader from "../../components/admin/create/AdminCreateHeader";
import AdminCreateNotice from "../../components/admin/create/AdminCreateNotice";
import AdminCreateInfoSection from "../../components/admin/create/AdminCreateInfoSection";
import AdminCreateProductsSection from "../../components/admin/create/AdminCreateProductsSection";
import AdminCreateDriverSection from "../../components/admin/create/AdminCreateDriverSection";
import AdminCreateSubmitButton from "../../components/admin/create/AdminCreateSubmitButton";

import adminCreateLivraisonTranslations from "../../i18n/adminCreateLivraison.translations";

import {
  getNomLivreur,
  getPriorityOptions,
  trouverLabel,
} from "../../utils/adminCreateLivraison.utils";

import styles from "../../styles/adminCreateLivraison.styles";

function AdminCreateLivraisonScreen() {
  const { isDark } = useTheme();
  const { language } = useLanguage();

  const t =
    adminCreateLivraisonTranslations[language] ||
    adminCreateLivraisonTranslations.fr;

  const {
    form,
    produitsSelectionnes,
    produitsDisponibles,
    livreursDisponibles,
    chargement,
    envoi,
    erreur,
    succes,

    updateField,
    updateProduit,
    ajouterProduit,
    retirerProduit,
    chargerDonnees,
    submit,
  } = useAdminCreateLivraison(t);

  const [modal, setModal] = useState({
    visible: false,
    title: "",
    options: [],
    onSelect: null,
  });

  const priorityOptions = useMemo(() => getPriorityOptions(t), [t]);

  const livreurOptions = useMemo(() => {
    return livreursDisponibles.map((livreur) => ({
      value: livreur.id,
      label: getNomLivreur(livreur),
      subLabel: livreur.email,
    }));
  }, [livreursDisponibles]);

  const productOptions = useMemo(() => {
    return produitsDisponibles.map((produit) => ({
      value: produit.id,
      label: produit.nom,
    }));
  }, [produitsDisponibles]);

  const priorityLabel = trouverLabel(priorityOptions, form.priorite, "");
  const livreurLabel = trouverLabel(livreurOptions, form.idLivreur, "");

  function ouvrirModal(title, options, onSelect) {
    setModal({
      visible: true,
      title,
      options,
      onSelect,
    });
  }

  function fermerModal() {
    setModal({
      visible: false,
      title: "",
      options: [],
      onSelect: null,
    });
  }

  function choisirOption(item) {
    modal.onSelect?.(item);
    fermerModal();
  }

  function ouvrirSelectionProduit(index) {
    ouvrirModal(t.selectProduct, productOptions, (item) => {
      updateProduit(index, "idProduit", item.value);
    });
  }

  return (
    <View style={[styles.page, isDark ? styles.pageDark : null]}>
      <AdminHeaderActions
        onRefresh={chargerDonnees}
        refreshing={chargement}
        notifications={[]}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        <AdminCreateHeader t={t} isDark={isDark} />

        <AdminCreateNotice erreur={erreur} succes={succes} />

        {chargement ? (
          <AdminFormSection title={t.loadingData} isDark={isDark}>
            <ActivityIndicator size="large" color="#2563EB" />
          </AdminFormSection>
        ) : (
          <>
            <AdminCreateInfoSection
              form={form}
              updateField={updateField}
              priorityLabel={priorityLabel}
              priorityOptions={priorityOptions}
              ouvrirModal={ouvrirModal}
              t={t}
              isDark={isDark}
            />

            <AdminCreateProductsSection
              produitsSelectionnes={produitsSelectionnes}
              produitsDisponibles={produitsDisponibles}
              updateProduit={updateProduit}
              ajouterProduit={ajouterProduit}
              retirerProduit={retirerProduit}
              ouvrirSelectionProduit={ouvrirSelectionProduit}
              t={t}
              isDark={isDark}
            />

            <AdminCreateDriverSection
              livreursDisponibles={livreursDisponibles}
              livreurLabel={livreurLabel}
              livreurOptions={livreurOptions}
              updateField={updateField}
              ouvrirModal={ouvrirModal}
              t={t}
              isDark={isDark}
            />

            <AdminCreateSubmitButton envoi={envoi} onPress={submit} t={t} />
          </>
        )}
      </ScrollView>

      <AdminSelectModal
        visible={modal.visible}
        title={modal.title}
        options={modal.options}
        onClose={fermerModal}
        onSelect={choisirOption}
        isDark={isDark}
      />
    </View>
  );
}

export default AdminCreateLivraisonScreen;