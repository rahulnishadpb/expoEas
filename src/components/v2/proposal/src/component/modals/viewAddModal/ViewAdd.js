import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import { pick, isCancel } from '@react-native-documents/picker';
import { WebView } from 'react-native-webview';
import { callingGetSignedUrl } from '../../../services/upload.service';
import CircularProgress from '../../progress/CircularProgress';
import { useSelector } from 'react-redux';
import createStyles from './style';

const ViewAdd = ({
  docs,
  removeFile,
  closePopup,
  enquiryId,
  draggableImg,
  onChange,
  IS_OCR_FIELD,
  label,
  totalPercentage,
  visible,
}) => {
  const [viewLoader, setViewLoader] = useState({});
  const [fileViewerVisible, setFileViewerVisible] = useState(false);
  const [fileUrlToView, setFileUrlToView] = useState('');
  const isMobile = true;
  const styles = useMemo(() => createStyles(), []);

  const viewFile = async (url) => {
    try {
      setViewLoader((prev) => ({ ...prev, [url]: true }));
      const data = await callingGetSignedUrl({ url, enquiryId });

      if (IS_OCR_FIELD && !isMobile) {
        draggableImg({ status: true, docData: data });
        closePopup();
      } else {
        setFileUrlToView(data.ttlDocUrl);
        setFileViewerVisible(true);
      }
    } catch (e) {
      console.error(e, 'error in fetching signed url');
    } finally {
      setViewLoader((prev) => ({ ...prev, [url]: false }));
    }
  };

  const pickFiles = async () => {
    try {
      const results = await pick({
        allowMultiSelection: true,
        type: ['image/*', 'application/pdf'],
      });
      onChange(results);
    } catch (err) {
      if (!isCancel(err)) {
        console.error(err);
      }
    }
  };

  const renderDocItem = ({ item }) => {
    const { uuid, name, data, isUploaded } = item;
    const fileProgress = totalPercentage ?? 0;
    return (
      <View style={styles.docItem}>
        <View style={styles.fileLabel}>
          <Text style={styles.fileName}>{name}</Text>
          {isUploaded ? (
            <Image source={'https://cdn.policybazaar.ae/common/images/logo.svg'} style={styles.checkIcon} />
          ) : (
            <CircularProgress
              strokeWidth={3}
              sqSize={22}
              greenLoader={true}
              progress={totalPercentage}
            />
          )}
        </View>
        {isUploaded && (
          <View style={styles.buttons}>
            <TouchableOpacity
              onPress={() => viewFile(data.url)}
              disabled={viewLoader[data.url]}
            >
              <Text style={styles.viewBtn}>
                {viewLoader[data.url] ? 'Viewing...' : 'View'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => removeFile(uuid)}>
              <Text style={styles.removeBtn}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  return (
    <>
      <Modal visible={visible} animationType="none" transparent={true}>
        <View style={styles.overlay}>
          <View style={styles.modalContainer}>
            <TouchableOpacity  onPress={closePopup}>
              <View style={styles.closeBtn}>
                <Text style={styles.viewerClose}>+</Text>
              </View>
            </TouchableOpacity>
            <Text style={styles.title}>{label}</Text>
            <TouchableOpacity style={styles.addButton} onPress={pickFiles}>
              <Text style={styles.addButtonText}>Add Files</Text>
            </TouchableOpacity>
            <FlatList
              data={docs}
              keyExtractor={(item) => item.uuid}
              renderItem={renderDocItem}
              contentContainerStyle={styles.docList}
            />
          </View>
        </View>
      </Modal>

      {/* WebView File Viewer Modal */}
      <Modal visible={fileViewerVisible} animationType="fade" transparent={true}>
        <View style={styles.viewerOverlay}>
          <View style={styles.viewerModal}>
            <View style={styles.viewerHeader}>
              <Text style={styles.viewerTitle}>Document Preview</Text>
              <TouchableOpacity onPress={() => setFileViewerVisible(false)}>
                <Text style={styles.viewerClose}>+</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.webviewContainer}>
              <WebView
                source={{ uri: fileUrlToView }}
                style={styles.webviewStyle}
                startInLoadingState
              />
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default ViewAdd;
