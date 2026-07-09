import { StyleSheet, Dimensions } from 'react-native';

const windowWidth = Dimensions.get('window').width;
const buttonSize = (windowWidth - 40 - 3 * 15) / 4; 

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5', 
    },
    displayContainer: {
        flex: 1, 
        justifyContent: 'flex-end', 
        alignItems: 'center', 
        paddingBottom: 40, 
    },
    displayText: {
        fontSize: 60,
        color: '#333333',
    },
    keypadContainer: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between', 
        marginBottom: 15, 
    },
    button: {
        width: buttonSize,
        height: buttonSize,
        backgroundColor: '#FFFFFF',
        borderRadius: buttonSize / 2, 
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2, 
        shadowColor: '#000', 
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    buttonZero: {
        width: buttonSize * 2 + 15, 
        alignItems: 'center', 
    },
    buttonClear: {
        width: '100%', 
        height: buttonSize,
    },
    buttonOperator: {
        backgroundColor: '#FFFFFF',
    },
    buttonEqual: {
        backgroundColor: '#FF8C00', 
    },
    buttonText: {
        fontSize: 32,
        color: '#333333',
    },
    operatorText: {
        color: '#FF8C00', 
        fontSize: 36,
    },
    equalText: {
        color: '#FFFFFF', 
    }
});