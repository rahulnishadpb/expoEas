import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
} from 'react-native';
import createStyles from './styles';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Card from '../../card/Card';


const ProductListPopup = ({ visible, onClose, productList, onProductPress }) => {
    const styles = createStyles();

    const onPressHandler = card => {
        onProductPress(card);
        onClose();
      };

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="slide"
            onRequestClose={onClose}
        >
            <View style={styles.productListOverlay}>
                <View style={styles.productListContainer}>
                    <View style={styles.productListHeader}>
                        <Text style={styles.productListHeaderTitle}>Choose Insurance Product</Text>
                        <TouchableOpacity onPress={onClose} style={styles.productListCloseButton}>
                            <MaterialIcons name="close" size={24} color={styles.productListCloseIcon} />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.productListContent}>
                        {productList &&
                            productList.map((card, i) => {
                                return (
                                    <View key={i} style={styles.productCardContainer}>
                                        <Card onPress={() => onPressHandler(card)} cardInfo={card} />
                                    </View>
                                );
                            })}
                    </View>
                </View>
            </View>
        </Modal>
    );
};

export default ProductListPopup;
