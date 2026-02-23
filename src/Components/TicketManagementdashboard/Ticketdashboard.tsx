import React, { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable, type DropResult } from '@hello-pangea/dnd';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { Card } from 'react-bootstrap';
import ticketService from '../TicketManagement/TicketManagement.service';
import type { Ticket } from '../../Model/ticket.model';
import './TaskBoard.scss';

const statusMap: { [key: string]: Ticket['status'] } = {
  planned: 'Open',
  inprogress: 'In Progress',
  completed: 'Closed'
};

const reverseStatusMap: { [key in Ticket['status']]: string } = {
  'Open': 'planned',
  'In Progress': 'inprogress',
  'Closed': 'completed'
};

const formatDate = (dateString: string | number | Date) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2,'0');
  const month=String(date.getMonth()+1).padStart(2,'0');
  const year=String(date.getFullYear());
  return `${day}-${month}-${year}`;
};

// New TicketCard component for each ticket
const TicketCard: React.FC<{ ticket: Ticket }> = ({ ticket }) => {
  const [attachmentUrl, setAttachmentUrl] = useState<string | null>(null);

  useEffect(() => {
    if ((ticket as any).linkAttachmentFile) {  // replace with your actual property for file object
      const url = URL.createObjectURL((ticket as any).linkAttachmentFile);
      setAttachmentUrl(url);
      return () => URL.revokeObjectURL(url);
    } else if (ticket.linkAttachmentUrl) {
      // If you have URL string already, just set it directly
      setAttachmentUrl(ticket.linkAttachmentUrl);
    } else {
      setAttachmentUrl(null);
    }
  }, [ticket]);

  return (
    <Card className="mb-2">
      <Card.Body>
        {attachmentUrl && (
          <img
            src={attachmentUrl}
            alt="Linked Attachment"
            style={{ width: 100, height: "auto", marginBottom: 10, borderRadius: 4 }}
          />
        )}
        <Card.Title>{ticket.title || 'Untitled'}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{ticket.type} - {ticket.priority}</Card.Subtitle>
        <Card.Text>
          <strong>Start:</strong> {formatDate(ticket.startdate?.split('T')[0] || 'N/A')}<br />
          <strong>End:</strong> {formatDate(ticket.enddate?.split('T')[0] || 'N/A')}<br />
          <strong>Owned by:</strong> {ticket.ownedby}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

const TaskBoard: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const data = await ticketService.getAllTickets();
        setTickets(data);
      } catch (error) {
        console.error('Failed to fetch tickets', error);
      }
    };
    fetchTickets();
  }, []);

const onDragEnd = async (result: DropResult) => {
  const { destination, source, draggableId } = result;
  if (!destination || destination.droppableId === source.droppableId) return;

  const ticketId = parseInt(draggableId, 10);
  const movedTicket = tickets.find(ticket => Number(ticket.id) === ticketId);
  if (!movedTicket) return;

  const oldStatus = movedTicket.status;
  const newStatus = statusMap[destination.droppableId];

  console.log(`Ticket ID ${ticketId} status changed from '${oldStatus}' to '${newStatus}'`);

  const updatedTicket: Ticket = { ...movedTicket, status: newStatus };

  // Update locally
  const updatedTickets = tickets.map(ticket =>
    Number(ticket.id) === ticketId ? updatedTicket : ticket
  );
  setTickets(updatedTickets);

  // Persist update
  await ticketService.updateTicket(Number(movedTicket.id), { status: newStatus });
};



  const statuses = [
    { id: 'planned', title: 'Planned Tasks' },
    { id: 'inprogress', title: 'In Progress Tasks' },
    { id: 'completed', title: 'Completed Tasks' }
  ];

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="task-board">

        <div className="task-board-summary">
          {statuses.map(({ id, title }) => {
            const count = tickets.filter(ticket => reverseStatusMap[ticket.status] === id).length;
            const total = tickets.length || 1; // prevent divide-by-zero
            const percentage = (count / total) * 100;

            return (
              <div className="summary-card" key={id}>
                <div className="summary-title">{title.replace(' Tasks', '')}</div>
                <div className="summary-circle">
                  <CircularProgressbar
                    value={percentage}
                    text={`${count}`}
                    styles={buildStyles({
                      textColor: '#3e4a5b',
                      pathColor: '#3e4a5b',
                      trailColor: '#e5e5e5',
                      textSize: '16px'
                    })}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="task-board-columns">
          {statuses.map(column => (
            <Droppable key={column.id} droppableId={column.id}>
              {(provided) => (
                <div
                  className="task-column"
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                >
                  <h5><strong>{column.title}</strong></h5>
                  {tickets
                    .filter(ticket => reverseStatusMap[ticket.status] === column.id)
                    .map((ticket, index) => (
                      <Draggable
                        key={ticket.id?.toString()}
                        draggableId={ticket.id?.toString() || ''}
                        index={index}
                      >
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            
                          >
                            <TicketCard ticket={ticket} />
                          </div>
                        )}
                      </Draggable>
                    ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>

      </div>
    </DragDropContext>

  );
};

export default TaskBoard;
