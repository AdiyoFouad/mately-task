import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import { Task } from '../services/api';

interface Props {
	tasks: Task[];
}

const TaskList: React.FC<Props> = ({ tasks }) => {
	const getStatusStyle = (status: Task['status']) => {
		const styles: Record<Task['status'], { bg: string; gradient: string; icon: string }> = {
			todo: { bg: '#f8f9fa', gradient: '#e9ecef', icon: '⏳' },
			in_progress: { bg: '#cce5ff', gradient: '#b8daff', icon: '🔄️' },
			done: { bg: '#d4edda', gradient: '#c3e6cb', icon: '✅' }
		};
		return styles[status];
	};

	const renderTask = ({ item }: { item: Task }) => {
		const statusStyle = getStatusStyle(item.status);

		return (
			<View style={[
				styles.task,
				{
					backgroundColor: statusStyle.bg,
					borderTopColor: statusStyle.gradient,
					height: 120
				}
			]}>
				{/* Icon status */}
				<View style={styles.statusIconContainer}>
					<Text style={styles.statusIcon}>{statusStyle.icon}</Text>
				</View>

				{/* Title */}
				<Text style={styles.title} numberOfLines={2}>{item.title}</Text>

				{/* Meta */}
				<View style={styles.meta}>
					<View style={styles.statusBadge}>
						<Text style={styles.status}>{item.status.replace('_', ' ').toUpperCase()}</Text>
					</View>
					<Text style={styles.date}>
						{new Date(item.createdAt).toLocaleString('fr-FR', {
							hour: '2-digit',
							minute: '2-digit'
						})}
					</Text>
				</View>
			</View>
		);
	};

	if (tasks.length === 0) {
		return (
			<View style={styles.emptyContainer}>
				<Text style={styles.emptyText}>📭</Text>
				<Text style={styles.emptyTitle}>Aucune tâche</Text>
				<Text style={styles.emptySubtext}>Simulez pour voir la magie !</Text>
			</View>
		);
	}

	return (
		<FlatList
			data={tasks}
			renderItem={renderTask}
			keyExtractor={item => item._id}
			style={styles.list}
			contentContainerStyle={styles.listContent}
			showsVerticalScrollIndicator={false}
			ItemSeparatorComponent={() => <View style={styles.separator} />}
		/>
	);
};

const styles = StyleSheet.create({
	list: {
		flex: 1,
	},
	listContent: {
		paddingBottom: 20,
	},
	separator: {
		height: 16,
	},
	task: {
		padding: 20,
		marginHorizontal: 8,
		marginBottom: 12,
		borderRadius: 20,
		borderTopWidth: 4,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 8 },
		shadowOpacity: 0.15,
		shadowRadius: 16,
		elevation: 12,
		justifyContent: 'space-between',
		overflow: 'hidden',
	},
	statusIconContainer: {
		position: 'absolute',
		top: 12,
		right: 16,
		width: 32,
		height: 32,
		borderRadius: 16,
		backgroundColor: 'rgba(255,255,255,0.7)',
		justifyContent: 'center',
		alignItems: 'center',
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.2,
		shadowRadius: 4,
		elevation: 4,
	},
	statusIcon: {
		fontSize: 14,
		fontWeight: 'bold',
	},
	title: {
		fontSize: 18,
		fontWeight: '800',
		color: '#1a1a1a',
		lineHeight: 24,
		marginTop: 4,
		marginRight: 44,
	},
	meta: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},
	statusBadge: {
		backgroundColor: 'rgba(0,0,0,0.1)',
		paddingHorizontal: 10,
		paddingVertical: 4,
		borderRadius: 12,
		minWidth: 70,
		alignItems: 'center',
	},
	status: {
		fontSize: 11,
		fontWeight: '700',
		color: '#555',
		textTransform: 'uppercase',
		letterSpacing: 1,
	},
	date: {
		fontSize: 15,
		fontWeight: '600',
		color: '#777',
		fontVariant: ['tabular-nums'],
	},
	emptyContainer: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		paddingHorizontal: 40,
	},
	emptyText: {
		fontSize: 64,
		opacity: 0.3,
	},
	emptyTitle: {
		fontSize: 20,
		fontWeight: '700',
		color: '#666',
		marginTop: 16,
		marginBottom: 8,
	},
	emptySubtext: {
		fontSize: 15,
		color: '#999',
		textAlign: 'center',
		lineHeight: 22,
	},
});

export default TaskList;
