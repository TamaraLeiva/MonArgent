package com.monargent.backend.service.impl;

import com.monargent.backend.dto.notification.NotificationResponse;
import com.monargent.backend.entity.Notification;
import com.monargent.backend.entity.User;
import com.monargent.backend.enums.NotificationType;
import com.monargent.backend.exception.ResourceNotFoundException;
import com.monargent.backend.repository.NotificationRepository;
import com.monargent.backend.service.CurrentUserService;
import com.monargent.backend.service.NotificationService;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class NotificationServiceImpl implements NotificationService {

    private final NotificationRepository notificationRepository;
    private final CurrentUserService currentUserService;

    @Override
    @Transactional(readOnly = true)
    public List<NotificationResponse> findAll(Locale locale) {
        Locale loc = locale != null ? locale : Locale.forLanguageTag("es");
        return notificationRepository.findAllByUserIdOrderByCreatedAtDesc(currentUserService.getCurrentUserId())
            .stream().map(n -> toResponse(n, loc)).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public long countUnread() {
        return notificationRepository.countByUserIdAndReadFalse(currentUserService.getCurrentUserId());
    }

    @Override
    public NotificationResponse markAsRead(Long id, Locale locale) {
        Locale loc = locale != null ? locale : Locale.forLanguageTag("es");
        Notification notification = findOwned(id);
        notification.setRead(true);
        return toResponse(notificationRepository.save(notification), loc);
    }

    @Override
    public void markAllAsRead() {
        notificationRepository.findAllByUserIdOrderByCreatedAtDesc(currentUserService.getCurrentUserId())
            .forEach(n -> n.setRead(true));
    }

    @Override
    public void delete(Long id) {
        notificationRepository.delete(findOwned(id));
    }

    @Override
    public void createNotification(User user, NotificationType type, String message) {
        createNotification(user, type, message, null);
    }

    @Override
    public void createNotification(User user, NotificationType type, String message, Long referenceId) {
        notificationRepository.save(Notification.builder()
            .user(user)
            .type(type)
            .message(message)
            .referenceId(referenceId)
            .read(false)
            .build());
    }

    @Override
    public void createIfNotRecent(User user, NotificationType type, String message, Long referenceId, int hours) {
        LocalDateTime since = LocalDateTime.now().minusHours(hours);
        boolean exists = referenceId != null
            ? notificationRepository.existsByUserIdAndTypeAndReferenceIdAndCreatedAtAfter(
                user.getId(), type, referenceId, since)
            : notificationRepository.existsByUserIdAndTypeAndMessageAndCreatedAtAfter(
                user.getId(), type, message, since);
        if (!exists) {
            createNotification(user, type, message, referenceId);
        }
    }

    private Notification findOwned(Long id) {
        return notificationRepository.findByIdAndUserId(id, currentUserService.getCurrentUserId())
            .orElseThrow(() -> new ResourceNotFoundException("Notificación no encontrada"));
    }

    private NotificationResponse toResponse(Notification n, Locale locale) {
        return NotificationResponse.builder()
            .id(n.getId())
            .type(n.getType())
            .message(translateNotificationMessage(n.getMessage(), locale))
            .referenceId(n.getReferenceId())
            .read(n.isRead())
            .createdAt(n.getCreatedAt())
            .build();
    }

    private String translateNotificationMessage(String message, Locale locale) {
        if (message == null || locale == null || !locale.getLanguage().equals("en")) {
            return message;
        }

        Matcher m;

        m = Pattern.compile("^\"(.+)\" vence en (\\d+) días \\(día (\\d+)\\)\\.$").matcher(message);
        if (m.matches()) {
            String days = m.group(2);
            return "\"" + m.group(1) + "\" is due in " + days + " day" + ("1".equals(days) ? "" : "s")
                + " (day " + m.group(3) + ").";
        }

        m = Pattern.compile("^En (\\d+) días es el evento (.+)\\.$").matcher(message);
        if (m.matches()) {
            String days = m.group(1);
            return "In " + days + " day" + ("1".equals(days) ? "" : "s") + " is the event " + m.group(2) + ".";
        }

        m = Pattern.compile("^En 12 horas es el evento (.+)\\.$").matcher(message);
        if (m.matches()) {
            return "In 12 hours is the event " + m.group(1) + ".";
        }

        m = Pattern.compile("^Recordatorio: debés (.+) a (.+) en \"(.+)\"\\.$").matcher(message);
        if (m.matches()) {
            return "Reminder: you owe " + m.group(1) + " to " + m.group(2) + " in \"" + m.group(3) + "\".";
        }

        m = Pattern.compile("^Superaste el límite de (.+) este mes \\((.+) / (.+)\\)\\.$").matcher(message);
        if (m.matches()) {
            return "You exceeded the " + m.group(1) + " limit this month (" + m.group(2) + " / " + m.group(3) + ").";
        }

        m = Pattern.compile("^Llegaste al (\\d+)% del límite de (.+) \\((.+) / (.+)\\)\\.$").matcher(message);
        if (m.matches()) {
            return "You reached " + m.group(1) + "% of the " + m.group(2) + " limit (" + m.group(3) + " / " + m.group(4) + ").";
        }

        m = Pattern.compile("^(.+) te invitó al grupo \"(.+)\"\\.$").matcher(message);
        if (m.matches()) {
            return m.group(1) + " invited you to the group \"" + m.group(2) + "\".";
        }

        m = Pattern.compile("^(.+) subió un comprobante de (.+) en \"(.+)\"\\. Revisalo y confirmá el pago\\.$").matcher(message);
        if (m.matches()) {
            return m.group(1) + " uploaded a proof of " + m.group(2) + " in \"" + m.group(3) + "\". Review it and confirm the payment.";
        }

        m = Pattern.compile("^(.+) confirmó tu pago de (.+) en \"(.+)\"\\.$").matcher(message);
        if (m.matches()) {
            return m.group(1) + " confirmed your payment of " + m.group(2) + " in \"" + m.group(3) + "\".";
        }

        m = Pattern.compile("^(.+) marcó pago en efectivo de (.+) en \"(.+)\"\\. Confirmá si recibiste el dinero\\.$").matcher(message);
        if (m.matches()) {
            return m.group(1) + " marked a cash payment of " + m.group(2) + " in \"" + m.group(3) + "\". Confirm if you received the money.";
        }

        m = Pattern.compile("^Todos confirmaron los movimientos en \"(.+)\"\\. Ya podés ver la liquidación y pagar\\.$").matcher(message);
        if (m.matches()) {
            return "Everyone confirmed the movements in \"" + m.group(1) + "\". You can now see the settlement and pay.";
        }

        m = Pattern.compile("^(.+) confirmó los movimientos en \"(.+)\" \\((\\d+)/(\\d+)\\)\\.$").matcher(message);
        if (m.matches()) {
            return m.group(1) + " confirmed the movements in \"" + m.group(2) + "\" (" + m.group(3) + "/" + m.group(4) + ").";
        }

        return message;
    }
}
