import ContactMessage from '../models/ContactMessage.js';
import { getDbStatus } from '../config/db.js';

/**
 * POST /api/contact
 * Validates and persists a contact submission to MongoDB.
 * Refuses to fake success if MongoDB is not configured or unavailable.
 */
export async function submitContact(req, res, next) {
  try {
    if (!getDbStatus()) {
      return res.status(503).json({
        success: false,
        code: 'SERVICE_NOT_CONFIGURED',
        message:
          'Contact service is not configured yet (database connection unavailable). Please configure MONGO_URI or reach out directly via LinkedIn or GitHub.',
      });
    }

    const savedMessage = await ContactMessage.create(req.validatedContact);

    return res.status(201).json({
      success: true,
      message: 'Thank you for reaching out. Your message has been received.',
      data: {
        id: savedMessage._id,
        createdAt: savedMessage.createdAt,
      },
    });
  } catch (error) {
    return next(error);
  }
}
