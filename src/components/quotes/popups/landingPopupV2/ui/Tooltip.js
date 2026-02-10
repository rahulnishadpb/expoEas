import React, { useState } from "react";
import { StyleSheet, Image } from "react-native";
import CustomTooltip from "../../../../../common/tooltip/CustomTooltip";
import Icons from "../../../../../utilities/IconsV2";
import getColors from "../../../../../utilities/Color";

const Colors = getColors();
export const ToolTip = ({ tooltip }) => {

    return <CustomTooltip text={tooltip}>
        <Image
            style={[styles.informationIcon]}
            resizeMode="contain"
            source={Icons.IC_INFORMATION}
        />
    </CustomTooltip>
};

const styles = StyleSheet.create({
    informationIcon: {
        height: 12,
        width: 12,
        marginLeft: 5,
        tintColor: Colors.BLUE_D1
    },

});