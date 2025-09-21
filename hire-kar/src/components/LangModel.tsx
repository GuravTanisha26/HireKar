// import {
//   View,
//   Text,
//   Modal,
//   StyleSheet,
//   ActivityIndicator,
//   FlatList,
//   TouchableOpacity,
//   Dimensions,
//   Image,
// } from 'react-native';
// import React, {useState} from 'react';
// import { colors } from '../constants/theme';
// import { verticalScale } from '../utils/styling';
// import { useTranslation } from 'react-i18next';
// const {height, width} = Dimensions.get('window');


// const LanguageModal = ({
//   langModalVisible,
//   setLangModalVisible,
//   onSelectLang,
// }) => {

//   const {t} = useTranslation()
//   const [selectedLang, setSelectedLang] = useState(0);
//   const [languages, setLangauges] = useState([
//     {name: 'English', selected: true},
//     {name: 'हिन्दी', selected: false},
//     {name: 'മലയലം', selected: false},
//     {name: 'ਪੰਜਾਬੀ', selected: false},
//     {name: 'தமிழ்', selected: false},
//     {name: 'मराठी', selected: false},
//     {name: 'ಕಾನಡಾ', selected: false},
//   ]);


//   const onSelect = index => {
//     const temp = languages;
//     temp.map((item, ind) => {
//       if (index == ind) {
//         if (item.selected == true) {
//           item.selected = false;
//         } else {
//           item.selected = true;
//           setSelectedLang(index);
//         }
//       } else {
//         item.selected = false;
//       }
//     });
//     let temp2 = [];
//     temp.map(item => {
//       temp2.push(item);
//     });
//     setLangauges(temp2);
//   };
//   return (
//     <Modal
//       animationType="slide"
//       transparent={true}
//       visible={langModalVisible}
//       onRequestClose={() => {
//         setLangModalVisible(!langModalVisible);
//       }}>
//       <View style={styles.centeredView}>
//         <View style={styles.modalView}>
//           <Text style={styles.title}>{t('select-lang')}</Text>
//           <View style={{width: '100%'}}>
//             <FlatList
//               data={languages}
//               renderItem={({item, index}) => {
//                 return (
//                   <TouchableOpacity
//                     style={[
//                       styles.languageItem,
//                       {borderColor: item.selected == true ? colors.primary : colors.white},
//                     ]}
//                     onPress={() => {
//                       onSelect(index);
//                     }}>
//                     {item.selected == true ? (
//                       <Image
//                         source={require('@/src/assets/images/selected.png')}
//                         style={[styles.icon, {tintColor:colors.primary }]}
//                       />
//                     ) : (
//                       <Image
//                         source={require('@/src/assets/images/non_selected.png')}
//                         style={styles.icon}
//                       />
//                     )}

//                     <Text
//                       style={{
//                         marginLeft: 20,
//                         fontSize: 18,
//                         color: item.selected == true ? colors.primary : 'white',
//                       }}>
//                       {item.name}
//                     </Text>
//                   </TouchableOpacity>
//                 );
//               }}
//             />
//           </View>
//           <View style={styles.btns}>
//             <TouchableOpacity
//               style={styles.btn1}
//               onPress={() => {
//                 setLangModalVisible(false);
//               }}>
//               <Text className='font-bold text-[18px]'>{t('cancel')}</Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={styles.btn2}
//               onPress={() => {
//                 setLangModalVisible(false);
//                 onSelectLang(selectedLang);
//               }}>
//               <Text className='font-bold text-[18px]' style={{color:colors.black}}>Apply</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     </Modal>
//   );
// };

// export default LanguageModal;
// const styles = StyleSheet.create({
//   centeredView: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 22,
//     backgroundColor: 'rgba(0,0,0,.5)',
//   },
//   modalView: {
//     margin: 20,
//     width: width - verticalScale(70),
//     // height: height / 2,

//     backgroundColor: colors.neutral800,
//     borderRadius: 20,
//     padding: 35,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 4,
//     elevation: 5,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: colors.white
//   },
//   languageItem: {
//     width: '100%',
//     height: 50,
//     borderRadius: 10,
//     borderWidth: 1,
//     marginTop: 10,
//     paddingLeft: 10,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   icon: {
//     width: 24,
//     height: 24,
//   },
//   btns: {
//     flexDirection: 'row',
//     width: '100%',
//     justifyContent: 'space-evenly',
//     alignItems: 'center',
//     marginTop: 20,
//     marginBottom: 20,
//   },
//   btn1: {
//     width: '40%',
//     height: 50,
//     borderRadius: 10,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: colors.neutral200
//   },
//   btn2: {
//     width: '40%',
//     height: 50,
//     borderRadius: 10,
//     backgroundColor: colors.primary,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });



import {
  View,
  Text,
  Modal,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import React, {useState} from 'react';
import { colors } from '../constants/theme';
import { verticalScale } from '../utils/styling';
import { useTranslation } from 'react-i18next';
const {height, width} = Dimensions.get('window');

const LanguageModal = ({
  langModalVisible,
  setLangModalVisible,
  onSelectLang,
}) => {
  const {t} = useTranslation();

  // ✅ Use code + name
  const [languages, setLanguages] = useState([
    { code: 'en', name: 'English', selected: true },
    { code: 'hi', name: 'हिन्दी', selected: false },
    { code: 'ml', name: 'മലയലം', selected: false },
    { code: 'pj', name: 'ਪੰਜਾਬੀ', selected: false },
    { code: 'tl', name: 'தமிழ்', selected: false },
    { code: 'mr', name: 'मराठी', selected: false },
    { code: 'kn', name: 'ಕನ್ನಡ', selected: false },
  ]);

  const [selectedLang, setSelectedLang] = useState('en'); // ✅ track by code

  const onSelect = (code) => {
    const updated = languages.map((lang) => ({
      ...lang,
      selected: lang.code === code,
    }));
    setLanguages(updated);
    setSelectedLang(code); // ✅ store code
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={langModalVisible}
      onRequestClose={() => setLangModalVisible(!langModalVisible)}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.title}>{t('select-lang')}</Text>
          <View style={{width: '100%'}}>
            <FlatList
              data={languages}
              keyExtractor={(item) => item.code}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={[
                    styles.languageItem,
                    {borderColor: item.selected ? colors.primary : colors.white},
                  ]}
                  onPress={() => onSelect(item.code)}>
                  <Image
                    source={
                      item.selected
                        ? require('@/src/assets/images/selected.png')
                        : require('@/src/assets/images/non_selected.png')
                    }
                    style={[
                      styles.icon,
                      item.selected && {tintColor: colors.primary},
                    ]}
                  />
                  <Text
                    style={{
                      marginLeft: 20,
                      fontSize: 18,
                      color: item.selected ? colors.primary : 'white',
                    }}>
                    {item.name}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>

          {/* Buttons */}
          <View style={styles.btns}>
            <TouchableOpacity
              style={styles.btn1}
              onPress={() => setLangModalVisible(false)}>
              <Text className="font-bold text-[18px]">{t('cancel')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
            style={[styles.btn2]}
              onPress={() => {
                setLangModalVisible(false);
                onSelectLang(selectedLang); // ✅ pass code (ex: "hi")
              }}>
              <Text
                className="font-bold"
                style={{color: colors.black, fontSize: verticalScale(13),textAlign:"center"}}>
                {t('apply')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default LanguageModal;

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
    backgroundColor: 'rgba(0,0,0,.5)',
  },
  modalView: {
    margin: 20,
    width: width - verticalScale(70),
    backgroundColor: colors.neutral800,
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.white,
  },
  languageItem: {
    width: '100%',
    height: 50,
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 10,
    paddingLeft: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 24,
    height: 24,
  },
  btns: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  btn1: {
    width: '40%',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.neutral200,
  },
  btn2: {
    width: '40%',
    height: 50,
    borderRadius: 10,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: verticalScale(13)
  },
});
