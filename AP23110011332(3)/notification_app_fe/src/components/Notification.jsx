import React from 'react';
import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import { Briefcase, Activity, Calendar } from 'lucide-react';
import { format } from 'date-fns';

const typeConfig = {
  Placement: { color: 'primary', icon: <Briefcase size={18} /> },
  Result: { color: 'secondary', icon: <Activity size={18} /> },
  Event: { color: 'success', icon: <Calendar size={18} /> }
};

const NotificationItem = ({ notification, isUnread = false, onRead }) => {
  const { Type, Message, Timestamp } = notification;
  const config = typeConfig[Type] || { color: 'default', icon: <Activity size={18} /> };

  const formattedTime = format(new Date(Timestamp), 'MMM dd, yyyy h:mm a');

  return (
    <Card
      variant="outlined"
      sx={{
        mb: 2,
        transition: '0.2s',
        borderLeft: isUnread ? `4px solid` : '1px solid',
        borderLeftColor: isUnread ? `${config.color}.main` : 'divider',
        backgroundColor: isUnread ? 'action.hover' : 'background.paper',
        '&:hover': {
          boxShadow: 2,
          cursor: isUnread ? 'pointer' : 'default'
        }
      }}
      onClick={isUnread ? () => onRead(notification.ID) : undefined}
    >
      <CardContent sx={{ pb: '16px !important', display: 'flex', alignItems: 'flex-start', gap: 2 }}>
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 40,
          height: 40,
          borderRadius: '50%',
          backgroundColor: `${config.color}.light`,
          color: `${config.color}.dark`
        }}>
          {config.icon}
        </Box>
        <Box sx={{ flex: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
            <Chip label={Type} color={config.color} size="small" variant="outlined" />
            <Typography variant="caption" color="text.secondary">
              {formattedTime}
            </Typography>
          </Box>
          <Typography variant="body1" sx={{ fontWeight: isUnread ? 600 : 400 }}>
            {Message}
          </Typography>
        </Box>
        {isUnread && (
          <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'primary.main', mt: 1.5 }} />
        )}
      </CardContent>
    </Card>
  );
};

export default NotificationItem;
