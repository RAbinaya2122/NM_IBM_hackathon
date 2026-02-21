import { Appointment } from '../types';

export const generateGoogleCalendarUrl = (appointment: Appointment) => {
  const startTime = new Date(`${appointment.date}T${appointment.time}`).toISOString().replace(/-|:|\.\d\d\d/g, '');
  // Assuming 1 hour duration
  const endDate = new Date(new Date(`${appointment.date}T${appointment.time}`).getTime() + 60 * 60 * 1000).toISOString().replace(/-|:|\.\d\d\d/g, '');
  
  const title = encodeURIComponent(`Appointment with ${appointment.doctorName}`);
  const details = encodeURIComponent(`Type: ${appointment.type}\nNotes: ${appointment.notes || 'None'}\nToken: ${appointment.tokenNumber}`);
  const location = encodeURIComponent('MediCare Hospital');

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startTime}/${endDate}&details=${details}&location=${location}`;
};
