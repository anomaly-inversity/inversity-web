import moment from 'moment';

export function formatDate(date: string | Date | undefined | null) {
	const current = moment(date);
	const diffDay = moment().diff(current, 'days');

	if (diffDay == 0) {
		return `Today, ${current.format('HH:mm')}`;
	} else if (diffDay == 1) {
		return 'Yesterday';
	} else if (diffDay <= 7) {
		return `${diffDay} days ago`;
	} else {
		return current.format('dd MMMM YYYY');
	}
}
