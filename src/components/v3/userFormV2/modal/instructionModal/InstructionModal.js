import React, { forwardRef } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView, Modal } from "react-native";
import { UPLOAD_INSTRUCTION } from "../../utils/constants";
import { styles } from "./style";

const InstructionModal = forwardRef((props, ref) => {
   const { isVisible = false, setIsComponentVisible } = props;

   return (
      <Modal
         visible={isVisible}
         transparent={true}
         animationType="fade"
         onRequestClose={() => setIsComponentVisible(false)}
      >
         <View style={styles.readInstructions}>
            <View style={styles.outerSection} />
            <View style={styles.readInstructionsBody} ref={ref}>
               <TouchableOpacity
                  style={styles.closeNote}
                  onPress={() => setIsComponentVisible(false)}
               >
                  <View style={styles.closeNoteDiv} />
               </TouchableOpacity>
               
               <Text style={styles.noteTitle}>Please note:</Text>
               
               <ScrollView style={styles.noteUl} showsVerticalScrollIndicator={false}>
                  {UPLOAD_INSTRUCTION.map(({ imgUrl, imgAlt, text }, index) => {
                     return (
                        <View key={index} style={styles.noteLi}>
                           <Image 
                              source={{ uri: imgUrl }} 
                              style={styles.noteImage}
                              resizeMode="contain"
                           />
                           <Text style={styles.noteText}>{text}</Text>
                        </View>
                     );
                  })}
               </ScrollView>
            </View>
         </View>
      </Modal>
   );
});

export default InstructionModal;
