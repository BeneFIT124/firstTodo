import { createSettingsStyles } from '@/assets/styles/settings.styles';
import { api } from '@/convex/_generated/api';
import useTheme from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from 'convex/react';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Text, View } from 'react-native';

const ProgressStats = () => {

    const { colors } = useTheme();
    const settingsStyles = createSettingsStyles(colors)

    const todos = useQuery(api.todos.getTodos);
    const completedCount = todos ? todos.filter((todo) => todo.isCompleted).length : 0;
    const totalCount = todos ? todos.length : 0;
    const activeCount = totalCount > 0 ? totalCount - completedCount : 0;

    return (
        <LinearGradient
            colors={colors.gradients.surface}
            style={settingsStyles.section}>
            <Text style={settingsStyles.sectionTitle}>Progress stats</Text>
            <View style={settingsStyles.statsContainer}>
                <LinearGradient colors={colors.gradients.background}
                    style={[settingsStyles.statCard, { borderLeftColor: colors.primary }]}
                >
                    <View style={settingsStyles.statIconContainer}>
                        <LinearGradient colors={colors.gradients.primary} style={settingsStyles.statIcon}>
                            <Ionicons name='list' size={20} color="#fff" />
                        </LinearGradient>
                    </View>
                    <View>
                        <Text style={settingsStyles.statNumber}>{totalCount}</Text>
                        <Text style={settingsStyles.statLabel}>Total Todo</Text>
                    </View>
                </LinearGradient>

                <LinearGradient colors={colors.gradients.background}
                    style={[settingsStyles.statCard, { borderLeftColor: colors.success }]}
                >
                    <View style={settingsStyles.statIconContainer}>
                        <LinearGradient colors={colors.gradients.success} style={settingsStyles.statIcon}>
                            <Ionicons name="checkmark-circle" size={20} color="#fff" />
                        </LinearGradient>
                    </View>
                    <View>
                        <Text style={settingsStyles.statNumber}>{completedCount}</Text>
                        <Text style={settingsStyles.statLabel}>Completed Todo</Text>
                    </View>
                </LinearGradient>

                <LinearGradient colors={colors.gradients.background}
                    style={[settingsStyles.statCard, { borderLeftColor: colors.warning }]}
                >
                    <View style={settingsStyles.statIconContainer}>
                        <LinearGradient colors={colors.gradients.warning} style={settingsStyles.statIcon}>
                            <Ionicons name='time' size={20} color="#fff" />
                        </LinearGradient>
                    </View>
                    <View>
                        <Text style={settingsStyles.statNumber}>{activeCount}</Text>
                        <Text style={settingsStyles.statLabel}>Active Todo</Text>
                    </View>
                </LinearGradient>
            </View>
        </LinearGradient>
    )
}

export default ProgressStats