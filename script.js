document.addEventListener('DOMContentLoaded', function() {
    var calendarEl = document.getElementById('calendar');
    
    var calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: 'dayGridMonth',
        locale: 'ms', // Set bahasa Melayu (Isnin, Selasa, etc.)
        headerToolbar: {
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay'
        },
        editable: true,
        selectable: true,
        
        // Fungsi bila kita KLIK pada tarikh untuk SET EVENT
        select: function(info) {
            var title = prompt('Masukkan nama aktiviti untuk tarikh ' + info.startStr + ':');
            
            if (title) {
                calendar.addEvent({
                    title: title,
                    start: info.startStr,
                    end: info.endStr,
                    allDay: info.allDay
                });
                alert('Aktiviti berjaya disimpan!');
            }
            calendar.unselect();
        },

        // Fungsi bila kita KLIK pada event yang dah sedia ada (untuk padam)
        eventClick: function(info) {
            if (confirm("Adakah anda nak padam aktiviti '" + info.event.title + "'?")) {
                info.event.remove();
            }
        }
    });

    calendar.render();
});