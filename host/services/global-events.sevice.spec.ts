import { GlobalEventsService } from '../../src/services/global-events.service';


describe('global events service', () => {
    it('ctor', () => {
        const p = new GlobalEventsService();
        expect(p).toBeDefined();
    });
});
