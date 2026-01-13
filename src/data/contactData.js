/* Esto en una app real NO EXISTE, solo estamos guardando datos de mook (boceto) para hacer pruebas */
const contact_data = [
    {
        contact_id: 1,
        contact_name: 'Maria',
        contact_avatar: '../../../cotacto.jpg',
        contact_unseen_messages: 5,
        last_message_content: 'testing',
        last_message_state: 'RECEIVED',/*'NOT_SEND' | 'NOT_RECEIVED' | 'RECEIVED' | 'SEEN'*/
        last_message_created_at: new Date(),
        messages: [
            {
                message_id: 1,
                message_content: 'Que tal?',
                message_state: 'SEEN',
                message_created_at: new Date(),
                send_by_me: true
            },
            {
               message_id: 2,
                message_content: 'Todo Bien?',
                message_state: 'SEEN',
                message_created_at: new Date(),
                send_by_me: false 
            }
        ]
    },
    {
        contact_id: 2,
        contact_name: 'Juan',
        contact_avatar: '../../../cotacto.jpg',
        contact_unseen_messages: 0,
        last_message_content: 'Que tal?',
        last_message_state: 'SEEN',
        last_message_created_at: new Date(),
        messages:[{
                message_id: 1,
                message_content: 'Hola Juan?',
                message_state: 'SEEN',
                message_created_at: new Date(),
                send_by_me: true
            },
            {
               message_id: 2,
                message_content: 'Buen día?',
                message_state: 'SEEN',
                message_created_at: new Date(),
                send_by_me: false 
            }]
    },
    {
        contact_id: 3,
        contact_name: 'Esteban',
        contact_avatar: '../../../cotacto.jpg',
        contact_unseen_messages: 2,
        last_message_content: 'Hola',
        last_message_state: 'SEEN',
        last_message_created_at: new Date(),
        messages:[{
                message_id: 1,
                message_content: 'Buenas tardes?',
                message_state: 'SEEN',
                message_created_at: new Date(),
                send_by_me: true
            },
            {
               message_id: 2,
                message_content: 'Todo Bien?',
                message_state: 'SEEN',
                message_created_at: new Date(),
                send_by_me: false 
            }]
    },
    {
        contact_id: 4,
        contact_name: 'Nadia',
        contact_avatar: '../../../cotacto.jpg',
        contact_unseen_messages: 1,
        last_message_content: 'Hola',
        last_message_state: 'SEEN',
        last_message_created_at: new Date(),
        messages:[{
                message_id: 1,
                message_content: 'Hola un placer',
                message_state: 'SEEN',
                message_created_at: new Date(),
                send_by_me: true
            },
            {
               message_id: 2,
                message_content: 'Hola como te va?',
                message_state: 'SEEN',
                message_created_at: new Date(),
                send_by_me: false 
            }]
    },
    {
        contact_id: 5,
        contact_name: 'Hugo',
        contact_avatar: '../../../cotacto.jpg',
        contact_unseen_messages: 3,
        last_message_content: 'Buenas tardes',
        last_message_state: 'SEEN',
        last_message_created_at: new Date(),
        messages:[{
                message_id: 1,
                message_content: 'Que tal?',
                message_state: 'SEEN',
                message_created_at: new Date(),
                send_by_me: true
            },
            {
               message_id: 2,
                message_content: 'Todo Bien?',
                message_state: 'SEEN',
                message_created_at: new Date(),
                send_by_me: false 
            }]
    }
    
]

export default contact_data